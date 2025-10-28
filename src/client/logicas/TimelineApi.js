import { listagem, comentario, like, notifica, apaga } from '../actions/actionCreators';
import 'isomorphic-fetch';

export default class TimelineApi {
    static lista(urlPerfil){
      return dispatch => {
        return fetch(urlPerfil)
        .then(response => response.json())
        .then(fotos => {    
            dispatch(listagem(fotos));
            return fotos;
        });
      }              
    }

    static comenta(fotoId,textoComentario) {
      return dispatch => {
        const requestInfo = {
          method:'POST',
          body:JSON.stringify({texto:textoComentario}),
          headers: new Headers({
            'Content-type':'application/json'
          })
        };

        fetch(`http://localhost:8080/api/fotos/${fotoId}/comment?X-AUTH-TOKEN=${localStorage.getItem('auth-token')}`,requestInfo)
          .then(response => {
            if(response.ok){
              return response.json();
            } else {
              throw new Error("não foi possível comentar");
            }
          })
          .then(novoComentario => {
              dispatch(comentario(fotoId,novoComentario));            
              return novoComentario;
          }); 
      }     
    }    

    static like(fotoId){
      return dispatch => {
        fetch(`http://localhost:8080/api/fotos/${fotoId}/like?X-AUTH-TOKEN=${localStorage.getItem('auth-token')}`,{method:'POST'})
          .then(response => {
            if(response.ok) {
              return response.json();
            } else {            
              throw new Error("não foi possível realizar o like da foto");
            }
          })
          .then(liker => {          
            dispatch(like(fotoId,liker));   
            return liker;         
          });             
      } 
    }

    static pesquisa(login){
      return dispatch => {
        fetch(`http://localhost:8080/api/public/fotos/${login}`)
          .then(response => response.json())
          .then(fotos => {
            if(fotos.length === 0){
              dispatch(notifica('usuario não encontrado'));
            } else {
              dispatch(notifica('usuario encontrado'));
            }

            dispatch(listagem(fotos));
            return fotos;
          });      
      }
    }

    static apaga(fotoId) {
        // Retorna uma função para o Redux Thunk processar a dispatch
        return dispatch => {
            fetch(`http://localhost:8080/api/fotos/${fotoId}`, { // Endpoint de deleção
                // Ponto de Revisão 3.4: Utiliza o método DELETE
                method: 'DELETE', 
                headers: {
                    // Token é necessário para autenticação
                    'X-AUTH-TOKEN': localStorage.getItem('auth-token') || ''
                }
            })
            .then(response => {
                if (response.ok) {
                    // Ponto de Revisão: Notifica o usuário a cada exclusão
                    alert('Foto excluída com sucesso!'); 
                    
                    // Chama a Action Creator para o Reducer remover a foto da lista
                    dispatch(apaga(fotoId)); 

                } else if (response.status === 401) {
                    alert('Você não tem permissão para excluir esta foto. Login necessário.');
                } else {
                    alert('Falha ao excluir a foto. Tente novamente.');
                }
            });
        }
    }
}