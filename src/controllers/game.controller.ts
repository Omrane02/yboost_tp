import type { Request, Response } from "express";
import * as gameService from "../services/game.service.js";

export function getAll(_req: Request, res: Response) {
  res.status(200).json(gameService.getAllGames());
}

export function getById(req: Request, res: Response) {
  res.status(200).json(gameService.getGameById(req.params.id));
}

export function create(req: Request, res: Response) {
  res.status(201).json(gameService.createGame(req.body));
}

export function update(req: Request, res: Response) {
  res.status(200).json(gameService.updateGame(req.params.id, req.body));
}

export function remove(req: Request, res: Response) {
  gameService.deleteGame(req.params.id);
  res.status(204).send();
}