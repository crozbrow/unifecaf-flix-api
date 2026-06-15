CREATE DATABASE IF NOT EXISTS db_unifecaf_flix;

USE db_unifecaf_flix;

CREATE TABLE IF NOT EXISTS tbl_filme (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    sinopse TEXT NOT NULL,
    duracao TIME NOT NULL,
    data_lancamento DATE NOT NULL,
    foto_capa VARCHAR(255)
);

INSERT INTO tbl_filme 
(nome, sinopse, duracao, data_lancamento, foto_capa)
VALUES
('Interestelar', 'Um grupo de exploradores viaja através de um buraco de minhoca em busca de um novo lar para a humanidade.', '02:49:00', '2014-11-06', 'interestelar.jpg'),
('Matrix', 'Um hacker descobre que a realidade em que vive é uma simulação criada por máquinas.', '02:16:00', '1999-03-31', 'matrix.jpg'),
('O Senhor dos Anéis', 'Um jovem hobbit recebe a missão de destruir um poderoso anel antes que ele caia em mãos erradas.', '02:58:00', '2001-12-19', 'senhor-dos-aneis.jpg'),
('Vingadores Ultimato', 'Os heróis sobreviventes se unem para tentar reverter os danos causados por Thanos.', '03:01:00', '2019-04-25', 'vingadores-ultimato.jpg'),
('Cidade de Deus', 'A história do crescimento do crime organizado em uma comunidade do Rio de Janeiro.', '02:10:00', '2002-08-30', 'cidade-de-deus.jpg');