const whatsapp = require("./modulo/function.js")

app.get("/v1/whatsapp/listarDU", function(request, response){
    let lista = whatsapp.listarDU()
    response.json(lista)
    response.status(200)
})


app.get('/v1/whatsapp/listarDC/:num', function(request, response){
    let nmr = request.params.uf
    let exportar = whatsapp.listarDC(nmr)
    if(exportar){
        response.json(exportar)
        response.status(200)
    }else{
        response.status(404)
        response.json({"mensage": "nenhum dado foi encontrado."})
    }
})

app.get('/v1/whatsapp/listarDP/:num', function(request, response){
    let nmr = request.params.uf
    let exportar = whatsapp.listarDP(nmr)
    if(exportar){
        response.json(exportar)
        response.status(200)
    }else{
        response.status(404)
        response.json({"mensage": "nenhum dado foi encontrado."})
    }
})


app.get('/v1/whatsapp/listarMsg/:num', function(request, response){
    let nmr = request.params.uf
    let exportar = whatsapp.listarMsg(nmr)
    if(exportar){
        response.json(exportar)
        response.status(200)
    }else{
        response.status(404)
        response.json({"mensage": "nenhum dado foi encontrado."})
    }
})


app.get('/v1/whatsapp/listarCvs/:numero/:contato', function(request, response){

    let num = request.params.numero
    let nome = request.params.contato
    
    let exportar = whatsapp.listarCvs(num, nome)
    
    if(exportar){
        response.json(exportar)
        response.status(200)
    }else{
        response.status(404)
        response.json({"mensage": "nenhum dado foi encontrado."})
    }
})

app.get('/v1/whatsapp/listarCC/:numero/:contato/:chave', function(request, response){

    let num = request.params.numero
    let nome = request.params.contato
    let chave = request.params.chave

    let exportar = whatsapp.listarCC(num, nome, chave)
    
    if(exportar){
        response.json(exportar)
        response.status(200)
    }else{
        response.status(404)
        response.json({"mensage": "nenhum dado foi encontrado."})
    }
})


app.get("/v1/whatsapp/help", function(request, response){
    let docAPI = {
        "api-descripition": "api para manipular dados de mensagens",
        "date": "2026-14-04",
        "development": "ryan",
        "version": 1.0,
        "endPoints": [
            {
                "router1": "/v1/whatsapp/listarDU",
                "description": "Lista todos os dados de usuário independente do número"
            },
            {
                "router2": "/v1/whatsapp/listarDC/:num",
                "description": "Lista dados da conta do profile do usuário"
            },
            {
                "router3": "/v1/whatsapp/listarDP/:num",
                "description": "Lista dados de contato para cada usuário"
            },
            {
                "router4": "/v1/whatsapp/listarMsg/:num",
                "description": "Lista todas as mensagens trocadas de uma conta de usuário"
            },
            {
                "router5": "/v1/whatsapp/listarCvs/:numero/:contato",
                "description": "Lista uma conversa de um usuário e um contato"
            },
            {
                "router6": "/v1/whatsapp/listarCC/:numero/:contato/:chave",
                "description": "Realiza um filtro como pesquisa de palavra chave"
            },
            
        ]
    }
            response.json(docAPI)
})


app.listen(8080, function(){
    console.log("API aguardando novas requisiçoes...")
})