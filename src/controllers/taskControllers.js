import express from "express";
import Task from "../models/task.js";

export const cadastrarTask = async (req, res) => {
    const { title, description } = req.body;

    if (!title) {
        res.status(400).json({
            error: "campo título inválido",
            messagem: "O campo título é obrigatório"
        });
        return;
    }

    if (!description) {
        res.status(400).json({
            error: "campo descrição inválido",
            messagem: "O campo descrição é obrigatório"
        });
        return;
    }

    const novaTask = {
        title,
        description
    };

    try {
        const tarefaCriada = await Task.create(novaTask);
        res.status(201).json({ mensagem: "Tarefa criada com sucesso", tarefaCriada });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensagem: "Erro interno no servidor ao cadastrar" });
    }
};

export const listarAsTask = async (req, res) => {
    try {
        const tarefas = await Task.findAll();
        res.status(200).json({ mensagem: "Tarefas listadas com sucesso", tarefas });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensagem: "Erro interno no servidor ao listar as tarefas" });
    }
};