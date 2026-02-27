declare global {
  namespace NodeJS {
    interface ProcessEnv {
      MYSQL_HOST: string; //MySQL连接主机
      MYSQL_PORT: number; //MySQL连接端口
      MYSQL_DATABASE: string; //MySQL数据库
      MYSQL_USER: string; //MySQL连接用户名
      MYSQL_PASSWORD: string; //MySQL连接密码
    }
  }
}

export {};
