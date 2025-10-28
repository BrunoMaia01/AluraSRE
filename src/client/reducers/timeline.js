import { List } from 'immutable';

// Função auxiliar (trocaFoto) deve ser mantida
function trocaFoto(lista, fotoId, callbackAtualizaPropriedades) {
    const fotoEstadoAntigo = lista.find(foto => foto.id === fotoId);
    if (!fotoEstadoAntigo) {
        return lista; 
    }
    const novasPropriedades = callbackAtualizaPropriedades(fotoEstadoAntigo);
    const fotoEstadoNovo = Object.assign({}, fotoEstadoAntigo, novasPropriedades);
    const indiceDaLista = lista.findIndex(foto => foto.id === fotoId);
    return lista.set(indiceDaLista, fotoEstadoNovo);
}

// O Reducer principal
export function timeline(state = new List(), action) {
    if (action.type === 'LISTAGEM') {
        return new List(action.fotos);
    }

    if (action.type === 'COMENTARIO') {
        return trocaFoto(state, action.fotoId, fotoEstadoAntigo => {
            const novosComentarios = fotoEstadoAntigo.comentarios.concat(action.novoComentario);
            return { comentarios: novosComentarios };
        });
    }

    if (action.type === 'LIKE') {
        return trocaFoto(state, action.fotoId, fotoEstadoAntigo => {
            const likeada = !fotoEstadoAntigo.likeada;
            const liker = action.liker;
            const possivelLiker = fotoEstadoAntigo.likers.find(likerAtual => likerAtual.login === liker.login);

            let novosLikers;
            if (possivelLiker === undefined) {
                novosLikers = fotoEstadoAntigo.likers.concat(liker);
            } else {
                novosLikers = fotoEstadoAntigo.likers.filter(likerAtual => likerAtual.login !== liker.login);
            }

            return { likeada, likers: novosLikers };
        });
    }

    // Ponto de Revisão: Reducer implementando a exclusão
    if (action.type === 'APAGA') {
        // Post é removido da lista pós-exclusão
        const novaLista = state.filter(foto => foto.id !== action.fotoId);
        return novaLista;
    }

    return state;
}