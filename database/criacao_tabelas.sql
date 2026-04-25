CREATE TABLE endereco(
	id_endereco INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	cd_cep_endereco VARCHAR(8) NOT NULL,
	nm_logradouro_endereco VARCHAR(100) NOT NULL,
	cd_numero_endereco VARCHAR(10),
	ds_complemento_endereco VARCHAR(50),
	nm_bairro_endereco VARCHAR(50),
	nm_cidade_endereco VARCHAR(32) NOT NULL,
	sg_estado_endereco CHAR(2) NOT NULL,
	dt_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	cd_created_by INT,
	dt_updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	cd_updated_by INT
);

CREATE TABLE pessoa (
	id_pessoa INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	nm_pessoa VARCHAR(50) NOT NULL,
	cd_cpf VARCHAR(11) NOT NULL UNIQUE,
	cd_telefone_pessoa VARCHAR(15),
	ds_email_pessoa VARCHAR(100) NOT NULL,
	id_endereco INT,
	dt_nascimento_pessoa DATE NOT NULL,
	ds_genero_pessoa CHAR(1) NOT NULL,
	ic_ativa_inativa_pessoa BOOLEAN NOT NULL DEFAULT true,
	im_pessoa VARCHAR(255),
	dt_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	cd_created_by INT,
	dt_updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	cd_updated_by INT	
);

ALTER TABLE pessoa 
ADD CONSTRAINT fk_pessoa_endereco
	FOREIGN KEY (id_endereco)
	REFERENCES endereco(id_endereco)
	ON DELETE SET NULL,
ADD CONSTRAINT ck_genero_pessoa
	CHECK (ds_genero_pessoa IN ('M', 'F', 'O'));

CREATE TABLE cargo (
	id_cargo INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	nm_cargo VARCHAR(50) NOT NULL,
	vl_salario_inicial_cargo NUMERIC(10,2) NOT NULL,
	ic_nivel_acesso_cargo CHAR(1) NOT NULL,
	dt_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	cd_created_by INT,
	dt_updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	cd_updated_by INT,
	CONSTRAINT ck_nivel_acesso_cargo
		CHECK (ic_nivel_acesso_cargo IN ('1', '2', '3'))
);

CREATE TABLE funcionario (
	id_pessoa INT PRIMARY KEY,
	id_cargo INT,
	dt_contratacao_funcionario DATE NOT NULL DEFAULT CURRENT_DATE,
	cd_senha_funcionario VARCHAR(255),
	vl_salario_funcionario NUMERIC(10,2),
	ic_funcionario_ativo BOOLEAN DEFAULT true,
	dt_desligamento_funcionario DATE,
	ds_motivo_desligamento_funcionario VARCHAR(50),
	ds_desligamento_funcionario VARCHAR(255),
	dt_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	cd_created_by INT,
	dt_updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	cd_updated_by INT,
	CONSTRAINT fk_funcionario_pessoa
		FOREIGN KEY (id_pessoa)
		REFERENCES pessoa(id_pessoa),
	CONSTRAINT fk_funcionario_cargo
		FOREIGN KEY (id_cargo)
		REFERENCES cargo(id_cargo)
);

ALTER TABLE endereco
ADD CONSTRAINT fk_endereco_created_by
	FOREIGN KEY (cd_created_by)
	REFERENCES funcionario(id_pessoa),
ADD CONSTRAINT fk_endereco_updated_by
	FOREIGN KEY (cd_updated_by)
	REFERENCES funcionario(id_pessoa);

ALTER TABLE pessoa
ADD CONSTRAINT fk_pessoa_created_by
	FOREIGN KEY (cd_created_by)
	REFERENCES funcionario(id_pessoa),
ADD CONSTRAINT fk_pessoa_updated_by
	FOREIGN KEY (cd_updated_by)
	REFERENCES funcionario(id_pessoa);

ALTER TABLE cargo
ADD CONSTRAINT fk_cargo_created_by
	FOREIGN KEY (cd_created_by)
	REFERENCES funcionario(id_pessoa),
ADD CONSTRAINT fk_cargo_updated_by
	FOREIGN KEY (cd_updated_by)
	REFERENCES funcionario(id_pessoa);

ALTER TABLE funcionario
ADD CONSTRAINT fk_funcionario_created_by
	FOREIGN KEY (cd_created_by)
	REFERENCES funcionario(id_pessoa),
ADD CONSTRAINT fk_funcionario_updated_by
	FOREIGN KEY (cd_updated_by)
	REFERENCES funcionario(id_pessoa);