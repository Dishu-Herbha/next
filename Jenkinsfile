pipeline {
    agent any
    tools {
        nodejs 'node18'
    }

    parameters {
      //  string(
      //      name: 'BUILD_TAG',
      //      defaultValue: 'v1.0.0',
      //      description: 'Enter the build tag'
      //  )
        choice(
            name: 'DIR_NAME',
            choices: ['dev', 'qa', 'uat', 'dev-sanity'],
            description: 'Select the target project directory'
        )
    }




    environment {
        ECR_CREDENTIALS = credentials('aws-ecr-credentials')
        AWS_REGION = 'ap-south-1'
        AWS_ACCOUNT_ID = '491197934841'
        ECR_REPO = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/customer_dashboard"
        DOCKER_CREDENTIALS = credentials('DOCKER_CREDENTIALS')
        DOCKER_HOST = 'unix:///var/run/docker.sock'
        SONAR_SCANNER_VERSION = '6.1.0.4477'
        JAVA_HOME = '/usr/lib/jvm/java-17-openjdk-arm64'
        SONAR_SCANNER_OPTS = "-server"
        SONAR_PROJECT_KEY = 'customer_dashboard-${env.BRANCH_NAME}'
        SONAR_HOST_URL = 'https://sonarqube.onefin.app'
    }

 stages {
//        stage('Verify Build Tag') {
//            steps {
//                checkout([$class: 'GitSCM',
//                branches: [[name: "refs/tags/${params.BUILD_TAG}"]],
//                userRemoteConfigs: [[
//                url: 'https://github.com/1-Fin/taxation_frontend.git',
//                credentialsId: '1-Finance-Github'
//            ]]
//        ])
//    }
//}
    stage('Checkout Code') {
        steps {
            checkout scm
        }
    }
    stage('Code Quality & Security') {
        steps {
            script {
                env.SONAR_SCANNER_HOME = "${env.WORKSPACE}/.sonar/sonar-scanner-${env.SONAR_SCANNER_VERSION}-linux-aarch64"
                env.PATH = "${env.SONAR_SCANNER_HOME}/bin:${env.JAVA_HOME}/bin:${env.PATH}"

                sh """
                    if [ ! -d "${env.SONAR_SCANNER_HOME}" ]; then
                        mkdir -p ${env.WORKSPACE}/.sonar
                        curl -L https://binaries.sonarsource.com/Distribution/sonar-scanner-cli/sonar-scanner-cli-${SONAR_SCANNER_VERSION}-linux-aarch64.zip -o ${env.WORKSPACE}/.sonar/sonar-scanner.zip
                        unzip ${env.WORKSPACE}/.sonar/sonar-scanner.zip -d ${env.WORKSPACE}/.sonar/
                        rm ${env.WORKSPACE}/.sonar/sonar-scanner.zip
                    fi
                """

                 withCredentials([string(credentialsId: 'SONAR_TOKEN', variable: 'SONAR_TOKEN')]) {
                withSonarQubeEnv('SonarQube') {
                    sh '''
                        ${SONAR_SCANNER_HOME}/bin/sonar-scanner \
                        -Dsonar.projectKey=${SONAR_PROJECT_KEY} \
                        -Dsonar.sources=. \
                        -Dsonar.host.url=${SONAR_HOST_URL} \
                        -Dsonar.login=$SONAR_TOKEN \
                        -Dsonar.projectVersion=${BUILD_TAG}

                    '''
                }
            }
        }
    }
}
    
    stage('Build Docker Image') {
        steps {
	    
                script {
                     sh "docker build -t ${ECR_REPO}:${params.BUILD_TAG} ."
          
        }
    }
}
//    stage('Trivy Scan') {
//        steps {
//            script {
//
//                def reportDir = "trivy_reports/${env.BRANCH_NAME}/taxation_backend"
//                def reportFile = "${reportDir}/trivy-report-${params.BUILD_TAG}.html"
//                sh "mkdir -p ${reportDir}"  // Safely create it
//                sh """
//                    trivy image --severity HIGH,CRITICAL --exit-code 0 \
//                        --format template \
//                        --template @ci/templates/trivy-html.tmpl \
//                        --output ${reportFile} \
//                        ${ECR_REPO}:${params.BUILD_TAG}
//                """
//                archiveArtifacts allowEmptyArchive: true, artifacts: "${reportFile}"
//
//            }
//        }
//    }

   stage('Push to AWS ECR') {
            steps {
                script {
                    withCredentials([[$class: 'AmazonWebServicesCredentialsBinding', credentialsId: 'aws-ecr-credentials']]) {
                        sh """
                            aws ecr get-login-password --region ${AWS_REGION} | \
                            docker login --username AWS --password-stdin ${ECR_REPO}

                            docker push ${ECR_REPO}:${params.BUILD_TAG}
                        """
                    }
                }
            }
        }

    stage('Deploy via Ansible') {
        steps {
            withCredentials([sshUserPrivateKey(credentialsId: 'server-ssh-key', keyFileVariable: 'ANSIBLE_KEY')]) {
		dir('ansible') {
              
                    sh """
                        ansible-playbook -i inventory.ini deploy.yml \
                            --private-key=\$ANSIBLE_KEY \
                            --extra-vars "docker_image=${ECR_REPO}:${params.BUILD_TAG} working_dir=${env.DIR_NAME}/customer_dashboard_web project_name=customer_dashboard-${env.BRANCH_NAME} env_file=${env.DIR_NAME}/customer_dashboard_web/customer-web-dashboard.env compose_file=docker-compose.${env.DIR_NAME}.yml"
                    """
               }
            }
        }
    }
}

    post {
        always {
            script {
                def reportFile = "trivy_reports/${params.BUILD_TAG}/customer_dashboard_web/trivy-report.html"
                def reportFileUrl = "${BUILD_URL}artifact/${reportFile}"
                currentBuild.description = "🔍 <a href='${reportFileUrl}'>View Trivy HTML Report</a>"
            }
        }
    }
}
