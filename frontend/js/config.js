/*
=========================================
 MotionForge AI
 Arquivo: config.js
 Versão: 1.0.0-beta.4
=========================================
*/

/* =====================================
   MODO DO APLICATIVO
===================================== */

const APP_MODE = "serve";

/*
mock   = Simula o servidor
server = Usa o servidor Python
*/

/* =====================================
   CONFIGURAÇÃO DOS SERVIDORES
===================================== */

const SERVERS = [
    {
        id: 1,
        name: "Servidor Local",
        protocol: "http",
        host: "localhost",
        port: "8000"
    }
];
/*const SERVERS = [

    {

        id: 1,

        name: "Servidor Principal",

        protocol: "http",

        host: "192.168.1.100",

        port: "8000"

    }

];*/

/* =====================================
   SERVIDOR ATIVO
===================================== */

const ACTIVE_SERVER = SERVERS[0];

/* =====================================
   URL BASE
===================================== */

const API_BASE_URL =
`${ACTIVE_SERVER.protocol}://${ACTIVE_SERVER.host}:${ACTIVE_SERVER.port}`;

/* =====================================
   ROTAS
===================================== */

const API = {

    health: `${API_BASE_URL}/health`,

    upload: `${API_BASE_URL}/upload`

};