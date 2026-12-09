import { db } from "../database/database.js";
import { Game, type CreateGameInput } from "../models/game.model.js";

interface GameRow {
    id: number;
    title: string;
    editor: string;
    release_year: number;
    genre: string;
    rating: number;
}

function toGame(row: GameRow): Game {
    return new Game(row.id, row.title, row.editor, row.release_year, row.genre,row.rating);
}

export function findAll(): Game[] {
    const rows = db.prepare("SELECT * FROM games").all() as GameRow[];
    return rows.map(toGame);
}

export function findByID(id: number): Game | undefined {
    const row = db.prepare("SELECT * FROM games WHERE id = ?").get(id) as GameRow | undefined;
    return row ? toGame(row) : undefined;
}

export function create(input: CreateGameInput): Game {
    const result = db.prepare("INSERT INTO games (title, editor, release_year, genre, rating) VALUES (@title, @editor, @releaseYear, @genre, @rating)"
    ).run(input);

    return findByID(Number(result.lastInsertRowid))!;
}

export function update(id: number, input: CreateGameInput): Game | undefined {
    const result = db.prepare("UPDATE games SET title = @title, editor = @editor, release_year = @releaseYear, genre = @genre, rating = @rating WHERE id = @id").run({...input,id});

    return result.changes > 0 ? findByID(id) : undefined;
}

export function remove(id: number): boolean {
    const result = db.prepare("DELETE FROM games WHERE id = ?").run(id);
    return result.changes > 0;
}