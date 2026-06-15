const filmeModel = require('../model/filmeModel')

const listarFilmes = (req, res) => {

    filmeModel.getFilmes((erro, resultado) => {

        if (erro) {
            return res.status(500).json({
                erro: 'Erro interno do servidor'
            })
        }

        return res.status(200).json(resultado)

    })

}
const buscarFilmePorId = (req, res) => {

    const id = req.params.id

    filmeModel.getFilmeById(id, (erro, resultado) => {

        if (erro) {
            return res.status(500).json({
                erro: 'Erro interno do servidor'
            })
        }

        if (resultado.length === 0) {
            return res.status(404).json({
                mensagem: 'Filme não encontrado'
            })
        }

        return res.status(200).json(resultado[0])

    })

}
const filtrarFilmes = (req, res) => {

    const nome = req.query.nome

    if (!nome) {
        return res.status(400).json({
            mensagem: 'O parâmetro nome é obrigatório'
        })
    }

    filmeModel.filtrarFilmes(nome, (erro, resultado) => {

        if (erro) {
            return res.status(500).json({
                erro: 'Erro interno do servidor'
            })
        }

        if (resultado.length === 0) {
            return res.status(404).json({
                mensagem: 'Nenhum filme encontrado'
            })
        }

        return res.status(200).json(resultado)

    })
}

module.exports = {
    listarFilmes,
    buscarFilmePorId,
    filtrarFilmes
}