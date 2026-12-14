
pipeline {
    agent any

    environment {
        IMAGE_NAME = 'my-vanilla-js-app'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    docker.build(
                        "${IMAGE_NAME}:${BUILD_NUMBER}"
                    )
                    docker.build(
                        "${IMAGE_NAME}:latest"
                    )
                }
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-credentials',
                        usernameVariable: 'DOCKERHUB_USERNAME',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        echo "$DOCKERHUB_TOKEN" | docker login \
                        -u "$DOCKERHUB_USERNAME" --password-stdin

                        docker tag ${IMAGE_NAME}:${BUILD_NUMBER} \
                        $DOCKERHUB_USERNAME/${IMAGE_NAME}:${BUILD_NUMBER}

                        docker tag ${IMAGE_NAME}:latest \
                        $DOCKERHUB_USERNAME/${IMAGE_NAME}:latest

                        docker push $DOCKERHUB_USERNAME/${IMAGE_NAME}:${BUILD_NUMBER}
                        docker push $DOCKERHUB_USERNAME/${IMAGE_NAME}:latest

                        docker logout
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Docker image successfully pushed to Docker Hub!'
        }

        failure {
            echo 'Pipeline failed. Please check the console output.'
        }
    }
}
