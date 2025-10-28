// instalura-ssr/src/client/logicas/SignupApi.js

// Ponto de Revisão: Isola a lógica de API e usa Fetch API
export default class SignupApi {
    
    // Método que envia dados para o endpoint de cadastro
    static cadastra(login, senha, urlPerfil) {
        
        const dados = JSON.stringify({
            login: login,
            senha: senha,
            urlPerfil: urlPerfil
        });
        
        return fetch('http://localhost:8080/usuarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // Ponto de Revisão: Header X-AUTH-TOKEN vazio
                'X-AUTH-TOKEN': ''
            },
            body: dados
        })
        .then(response => {
            // Ponto de Revisão: Exibir mensagem de erro se a API estiver fora
            if (response.status === 404) {
                throw new Error("API Indisponível (404). Verifique se a API Java está rodando na porta 8080.");
            }
            
            // Retorna o status/corpo para o componente processar
            return {
                status: response.status,
                json: response.json() 
            };
        });
    }
}