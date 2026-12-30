pipeline{
    agent any
    stages{
        stage('checkout'){
            step{
                echo 'checking out source code from Github'
                checkout scm
            }
        }
        stage('Install Dependencies'){
            step{
                echo 'Installin npm dependencies'
                bat 'npm ci'
            }
        }
        stage('clean Previous Results'){
            step{
                echo 'Cleaning the previous allure Results'
                bat 'npm run allure-clean'
            }
        }
        stage('Automation Tests'){
            step{
                echo 'Executing playwright scripts'
                bat 'npm test'
            }
        }
    }
    post{
        always{
            echo 'genarating allure Results'
            script{
                if(fileExists('allure-results')){
                    allure([result:[[path:'allure-result']]])
                }else{
                    echo No Allure results found
                }
            }
        }
        success{
            echo 'Automation Excution completed successfully'
        }
        failure {
            echo 'Automation execution failed'
        }
    }
}