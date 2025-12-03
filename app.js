// 引入 express 框架
const express = require('express');
const app = express();
// 定义应用监听的端口号为 3000
const port = 3000;

// 定义一个简单的路由：当访问网站根目录 '/' 时，返回一句话
app.get('/', (req, res) => {
  res.send('Hello World! This is deployed by Jenkins.');
});

// 启动服务器，并在控制台打印提示信息
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
