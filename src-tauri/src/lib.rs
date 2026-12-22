use chrono::Local;
use rusqlite::{params, Connection, OptionalExtension};
use serde::Serialize;
use std::sync::Mutex;
use tauri::{Manager, State};

struct AppState {
    db: Mutex<Connection>,
}

#[derive(Serialize)]
struct Game {
    id: i64,
    title: String,
    platform: String,
    genre: String,
    status: String,
    rating: Option<i64>,
    notes: String,
    total_minutes: i64,
    session_count: i64,
}

#[derive(Serialize)]
struct Session {
    id: i64,
    game_id: i64,
    game_title: String,
    played_on: String,
    duration_minutes: i64,
    notes: String,
}

#[derive(Serialize)]
struct Dashboard {
    game_count: i64,
    completed_count: i64,
    session_count: i64,
    total_minutes: i64,
    currently_playing: Vec<Game>,
    recent_sessions: Vec<Session>,
}

fn db_error(error: impl std::fmt::Display) -> String {
    error.to_string()
}

fn load_games(db: &Connection) -> Result<Vec<Game>, String> {
    let mut statement = db.prepare(
        "SELECT g.id, g.title, g.platform, g.genre, g.status, g.rating, g.notes,
                COALESCE(SUM(s.duration_minutes), 0), COUNT(s.id)
         FROM games g LEFT JOIN sessions s ON s.game_id = g.id
         GROUP BY g.id ORDER BY g.title COLLATE NOCASE"
    ).map_err(db_error)?;

    let rows = statement.query_map([], |row| {
        Ok(Game {
            id: row.get(0)?,
            title: row.get(1)?,
            platform: row.get(2)?,
            genre: row.get(3)?,
            status: row.get(4)?,
            rating: row.get(5)?,
            notes: row.get(6)?,
            total_minutes: row.get(7)?,
            session_count: row.get(8)?,
        })
    }).map_err(db_error)?;

    rows.collect::<Result<Vec<_>, _>>().map_err(db_error)
}

fn load_recent_sessions(db: &Connection, limit: i64) -> Result<Vec<Session>, String> {
    let mut statement = db.prepare(
        "SELECT s.id, s.game_id, g.title, s.played_on, s.duration_minutes, s.notes
         FROM sessions s JOIN games g ON g.id = s.game_id
         ORDER BY s.played_on DESC, s.id DESC LIMIT ?1"
    ).map_err(db_error)?;

    let rows = statement.query_map([limit], |row| {
        Ok(Session {
            id: row.get(0)?,
            game_id: row.get(1)?,
            game_title: row.get(2)?,
            played_on: row.get(3)?,
            duration_minutes: row.get(4)?,
            notes: row.get(5)?,
        })
    }).map_err(db_error)?;

    rows.collect::<Result<Vec<_>, _>>().map_err(db_error)
}

#[tauri::command]
fn list_games(state: State<'_, AppState>) -> Result<Vec<Game>, String> {
    let db = state.db.lock().map_err(db_error)?;
    load_games(&db)
}

#[tauri::command]
fn add_game(
    state: State<'_, AppState>,
    title: String,
    platform: String,
    genre: String,
    status: String,
) -> Result<i64, String> {
    let title = title.trim();
    if title.is_empty() {
        return Err("Game title is required.".into());
    }

    let db = state.db.lock().map_err(db_error)?;
    db.execute(
        "INSERT INTO games (title, platform, genre, status) VALUES (?1, ?2, ?3, ?4)",
        params![title, platform.trim(), genre.trim(), status],
    ).map_err(db_error)?;
    Ok(db.last_insert_rowid())
}

#[tauri::command]
fn update_game(
    state: State<'_, AppState>,
    id: i64,
    platform: String,
    genre: String,
    status: String,
    rating: Option<i64>,
    notes: String,
) -> Result<(), String> {
    if let Some(value) = rating {
        if !(1..=10).contains(&value) {
            return Err("Rating must be between 1 and 10.".into());
        }
    }

    let db = state.db.lock().map_err(db_error)?;
    let changed = db.execute(
        "UPDATE games SET platform=?1, genre=?2, status=?3, rating=?4, notes=?5 WHERE id=?6",
        params![platform.trim(), genre.trim(), status, rating, notes.trim(), id],
    ).map_err(db_error)?;

    if changed == 0 {
        return Err("Game not found.".into());
    }
    Ok(())
}

#[tauri::command]
fn delete_game(state: State<'_, AppState>, id: i64) -> Result<(), String> {
    let db = state.db.lock().map_err(db_error)?;
    db.execute("DELETE FROM games WHERE id=?1", [id]).map_err(db_error)?;
    Ok(())
}

#[tauri::command]
fn add_session(
    state: State<'_, AppState>,
    game_id: i64,
    played_on: String,
    duration_minutes: i64,
    notes: String,
) -> Result<i64, String> {
    if duration_minutes < 1 || duration_minutes > 100_000 {
        return Err("Enter a session duration greater than zero.".into());
    }

    let date = if played_on.trim().is_empty() {
        Local::now().format("%Y-%m-%d").to_string()
    } else {
        played_on
    };

    let db = state.db.lock().map_err(db_error)?;
    let exists: Option<i64> = db.query_row(
        "SELECT id FROM games WHERE id=?1",
        [game_id],
        |row| row.get(0),
    ).optional().map_err(db_error)?;

    if exists.is_none() {
        return Err("That game could not be found.".into());
    }

    db.execute(
        "INSERT INTO sessions (game_id, played_on, duration_minutes, notes)
         VALUES (?1, ?2, ?3, ?4)",
        params![game_id, date, duration_minutes, notes.trim()],
    ).map_err(db_error)?;

    Ok(db.last_insert_rowid())
}

#[tauri::command]
fn list_sessions(state: State<'_, AppState>) -> Result<Vec<Session>, String> {
    let db = state.db.lock().map_err(db_error)?;
    load_recent_sessions(&db, 200)
}

#[tauri::command]
fn get_dashboard(state: State<'_, AppState>) -> Result<Dashboard, String> {
    let db = state.db.lock().map_err(db_error)?;

    let game_count: i64 = db.query_row("SELECT COUNT(*) FROM games", [], |r| r.get(0)).map_err(db_error)?;
    let completed_count: i64 = db.query_row("SELECT COUNT(*) FROM games WHERE status='Completed'", [], |r| r.get(0)).map_err(db_error)?;
    let session_count: i64 = db.query_row("SELECT COUNT(*) FROM sessions", [], |r| r.get(0)).map_err(db_error)?;
    let total_minutes: i64 = db.query_row("SELECT COALESCE(SUM(duration_minutes), 0) FROM sessions", [], |r| r.get(0)).map_err(db_error)?;

    let currently_playing = load_games(&db)?
        .into_iter()
        .filter(|game| game.status == "Playing")
        .collect();

    let recent_sessions = load_recent_sessions(&db, 6)?;

    Ok(Dashboard {
        game_count,
        completed_count,
        session_count,
        total_minutes,
        currently_playing,
        recent_sessions,
    })
}

fn initialise_database(path: &std::path::Path) -> Result<Connection, String> {
    let db = Connection::open(path).map_err(db_error)?;
    db.execute_batch(
        "PRAGMA foreign_keys = ON;
         PRAGMA journal_mode = WAL;
         CREATE TABLE IF NOT EXISTS games (
             id INTEGER PRIMARY KEY AUTOINCREMENT,
             title TEXT NOT NULL,
             platform TEXT NOT NULL DEFAULT '',
             genre TEXT NOT NULL DEFAULT '',
             status TEXT NOT NULL DEFAULT 'Backlog'
                 CHECK(status IN ('Backlog','Playing','Paused','Completed','Abandoned')),
             rating INTEGER CHECK(rating IS NULL OR (rating >= 1 AND rating <= 10)),
             notes TEXT NOT NULL DEFAULT '',
             created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
         );
         CREATE TABLE IF NOT EXISTS sessions (
             id INTEGER PRIMARY KEY AUTOINCREMENT,
             game_id INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
             played_on TEXT NOT NULL,
             duration_minutes INTEGER NOT NULL CHECK(duration_minutes > 0),
             notes TEXT NOT NULL DEFAULT '',
             created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
         );
         CREATE INDEX IF NOT EXISTS idx_sessions_game_id ON sessions(game_id);
         CREATE INDEX IF NOT EXISTS idx_sessions_played_on ON sessions(played_on);"
    ).map_err(db_error)?;
    Ok(db)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let app_data = app.path().app_data_dir()?;
            std::fs::create_dir_all(&app_data)?;
            let db_path = app_data.join("gaming-observatory.sqlite3");
            let db = initialise_database(&db_path)
                .map_err(std::io::Error::other)?;
            app.manage(AppState { db: Mutex::new(db) });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            list_games,
            add_game,
            update_game,
            delete_game,
            add_session,
            list_sessions,
            get_dashboard
        ])
        .run(tauri::generate_context!())
        .expect("error while running Gaming Observatory");
}
