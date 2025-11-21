// 定义一个流水线
pipeline {
    // 指定在任何可用的执行环境（agent）上运行
    agent any

    // 定义流水线的各个阶段
    stages {
        // 第一个阶段：构建（Build）
        stage('Build') {
            steps {
                // 在控制台输出一条信息
                echo 'Building the project...'
                // 执行 npm install 命令来安装项目所有依赖
                sh 'npm install'
            }
        }
        // 第二个阶段：测试（Test）
        stage('Test') {
            steps {
                echo 'Testing the project...'
                // 这里我们暂时不执行实际的测试，可以预留一个测试命令的位置
                // sh 'npm test' 
            }
        }
        // 第三个阶段：部署（Deploy）
        stage('Deploy') {
            steps {
                echo 'Deploying the project...'
                // 停止之前可能还在运行的旧版本应用，'|| true' 表示即使命令失败（即没有旧进程）也继续执行
                sh 'pkill -f \'node app.js\' || true'
                // 在后台启动新版本的应用，并将日志输出到 app.log 文件
                sh 'nohup node app.js > app.log 2>&1 &'
            }
        }
    }
}
