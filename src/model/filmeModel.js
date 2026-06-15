const conexao = require('../database/conexao')

const getFilmes = (callback) => {
    const sql = 'SELECT * FROM tbl_filme'

    conexao.query(sql, (erro, resultado) => {
        callback(erro, resultado)
    })
}
const getFilmeById = (id, callback) => {
    const sql = 'SELECT * FROM tbl_filme WHERE id = ?'

    conexao.query(sql, [id], (erro, resultado) => {
        callback(erro, resultado)
    })
}
const filtrarFilmes = (nome, callback) => {

    const sql = `
        SELECT *
        FROM tbl_filme
        WHERE nome LIKE ?
        OR sinopse LIKE ?
    `

    const filtro = `%${nome}%`

    conexao.query(sql, [filtro, filtro], (erro, resultado) => {
        callback(erro, resultado)
    })
}

module.exports = {
    getFilmes,
    getFilmeById,
    filtrarFilmes
}