import * as gameRepository from "../repositories/game.repository.js";
import type { Game, CreateGameInput } from "../models/game.model.js";


export class HttpError extends Error {
  status: number;
  details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.details = details;
  }
}



function parseId(rawId: unknown): number {
  if (typeof rawId !== "string" || !/^[1-9][0-9]*$/.test(rawId)) {
    throw new HttpError(400, "Identifiant invalide");
  }
  const id = Number(rawId);
  if (!Number.isSafeInteger(id)) {
    throw new HttpError(400, "Identifiant invalide");
  }
  return id;
}


// Vérifie le corps de la requête et renvoie des données propres
function validateInput(body: unknown): CreateGameInput {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    throw new HttpError(400, "Corps de requête invalide");
  }
  const data = body as Record<string, unknown>;
  const errors: string[] = [];

  for (const field of ["title", "editor", "genre"]) {
    const value = data[field];
    if (typeof value !== "string" || value.trim() === "") {
      errors.push(`${field} est obligatoire et doit être un texte non vide`);
    }
  }

  if (
    typeof data.releaseYear !== "number" ||
    !Number.isInteger(data.releaseYear) ||
    data.releaseYear < 1950 ||
    data.releaseYear > 2100
  ) {
    errors.push("releaseYear est obligatoire et doit être un entier entre 1950 et 2100");
  }

  if (
    typeof data.rating !== "number" ||
    !Number.isFinite(data.rating) ||
    data.rating < 0 ||
    data.rating > 10
  ) {
    errors.push("rating est obligatoire et doit être un nombre entre 0 et 10");
  }

  if (errors.length > 0) {
    throw new HttpError(400, "Données invalides", errors);
  }

  return {
    title: (data.title as string).trim(),
    editor: (data.editor as string).trim(),
    releaseYear: data.releaseYear as number,
    genre: (data.genre as string).trim(),
    rating: data.rating as number,
  };
}

export function getAllGames(): Game[] {
  return gameRepository.findAll();
}

export function getGameById(rawId: unknown): Game {
  const game = gameRepository.findByID(parseId(rawId));
  if (!game) {
    throw new HttpError(404, "Jeu introuvable");
  }
  return game;
}

export function createGame(body: unknown): Game {
  return gameRepository.create(validateInput(body));
}

export function updateGame(rawId: unknown, body: unknown): Game {
  const id = parseId(rawId);                 

  if (!gameRepository.findByID(id)) {        
    throw new HttpError(404, "Jeu introuvable");
  }

  const input = validateInput(body);         
  return gameRepository.update(id, input)!;  
}

export function deleteGame(rawId: unknown): void {
  const deleted = gameRepository.remove(parseId(rawId));
  if (!deleted) {
    throw new HttpError(404, "Jeu introuvable");
  }
}