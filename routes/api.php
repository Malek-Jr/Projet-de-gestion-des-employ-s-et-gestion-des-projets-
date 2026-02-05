<?php

use App\Http\Controllers\CommentController;
use App\Http\Controllers\EmployeController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HistoricController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\TaskController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::get('/historic', [HistoricController::class, 'index']);
Route::post('/historic', [HistoricController::class, 'store']);

Route::post('/employe/activite', [EmployeController::class, 'mettreAJourActivite']);
Route::get('/employe', [EmployeController::class, 'index']);
Route::post('/employe', [EmployeController::class, 'store']);
Route::put('/employe/{id}', [EmployeController::class, 'update']);
Route::delete('/employe/{id}', [EmployeController::class, 'destroy']);

Route::get('/project', [ProjectController::class, 'index']);
Route::post('/project', [ProjectController::class, 'store']);
Route::put('/project/{id}', [ProjectController::class, 'update']);
Route::delete('/project/{id}', [ProjectController::class, 'destroy']);

Route::post('/comments/count', [CommentController::class, 'count']);
Route::get('/comments/{idp}', [CommentController::class, 'index']);
Route::post('/comments', [CommentController::class, 'store']);
Route::delete('/comments', [CommentController::class, 'destroy']);

Route::post('/comments/tache1', [CommentController::class, 'indexTache']);
Route::post('/comments/tache', [CommentController::class, 'storeTache']);
Route::delete('/comments/tache', [CommentController::class, 'destroyTache']);

Route::get('/task', [TaskController::class, 'index']);
Route::post('/task', [TaskController::class, 'store']);
Route::put('/task/{id}', [TaskController::class, 'update']);
Route::delete('/task', [TaskController::class, 'destroy']);