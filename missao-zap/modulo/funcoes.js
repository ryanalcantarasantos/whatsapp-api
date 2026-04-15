const exportar = require('./contatos')

const whatsapp = exportar.contatos


const listarDU = function(){

    return whatsapp

}


const listarDC = function(num){
    let nmr = String(num) 
    let wht = {}

    whatsapp["whats-users"].forEach(function(objt){
        if(nmr == objt.number)
        wht = {
            nome: objt.account,
            nick: objt.nickname,
            foto: objt["profile-image"],
            numero: objt.number,
            bgCor: objt.background,
            criadoDesde: objt["created-since"]
        }
    })
        return wht
}

const listarDP = function(num){
    let nmr = String(num)
    let wht = []


    whatsapp["whats-users"].forEach(function(objt){
        if(nmr == objt.number){
            objt.contacts.forEach(function(dsc){
                wht.push({
                    nome: dsc.name,
                    foto: dsc.image,
                    description: dsc.description
                })
            })
        }  
    })
        return wht
}


const listarMsg = function(num){
    let nmr = String(num)
    let wht = []

    whatsapp["whats-users"].forEach(function(objt){
        if(nmr == objt.number){
            objt.contacts.forEach(function(ctt){
                ctt.messages.forEach(function(msg){
                    wht.push({
                        enviado: msg.sender,
                        conteudo: msg.content,
                        tempo: msg.time
                    })
                })
            })
        }  
    })
        
    return wht
}


const listarCvs = function(num, nomeContato) {
    let nmr = String(num)
    let resultado = {}

    whatsapp["whats-users"].forEach(function(objt) {
        if (nmr == objt.number) {
            resultado.nome   = objt.account
            resultado.nmr = objt.number

            objt.contacts.forEach(function(contato) {
                if (contato.name == nomeContato) {
                    resultado.conversa = contato.messages
                }
            })
        }
    })

    return resultado
}

const listarCC = function(num, nomeContato, palavra) {
    let nmr = String(num)
    let resultado = []

    whatsapp["whats-users"].forEach(function(objt) {
        if (nmr == objt.number) {

            objt.contacts.forEach(function(dsc) {
                if (dsc.name == nomeContato) { 

                    let msgFiltro = dsc.messages.filter(function(pChave) {
                        return pChave.content.toLowerCase().includes(palavra.toLowerCase())
                    })

                    if (msgFiltro.length > 0) {
                        resultado.push({
                            contato:   dsc.name,
                            foto:      dsc.image,
                            descricao: dsc.description,
                            mensagens: msgFiltro
                        })
                    }
                }
            })
        }
    })

    return resultado
}



module.exports = {
   listarDU,
   listarDC,
   listarDP,
   listarMsg,
   listarCvs,
   listarCC
 }