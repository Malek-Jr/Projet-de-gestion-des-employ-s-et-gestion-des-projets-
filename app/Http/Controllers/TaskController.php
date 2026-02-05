<?php
namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function index()
{
    try {
        $tasks = \App\Models\Task::all();
        return response()->json($tasks, 200);
    } catch (\Exception $e) {
        return response()->json(['error' => 'Erreur lors de la récupération des tâches', 'message' => $e->getMessage()], 500);
    }
}


public function store(Request $request)
{
    $task = new Task();

    $task->title = $request->input('title');
    $task->descriptionn = $request->input('descriptionn');
    $task->auteur = $request->input('auteur');
    $task->membres = $request->input('membres');
    $task->priority = $request->input('priority');
    $task->statuss = $request->input('statuss');
    $task->idp = $request->input('idp');

    // Dates (formatées)
    if ($request->filled('datecre')) {
        $task->datecre = date('Y-m-d H:i:s', strtotime($request->input('datecre')));
    }

    if ($request->filled('deadline')) {
        $task->deadline = date('Y-m-d', strtotime($request->input('deadline')));
    }

    if ($request->filled('datemodif')) {
        $task->datemodif = date('Y-m-d H:i:s', strtotime($request->input('datemodif')));
    }

    $task->save();

    return response()->json(['message' => 'Tâche ajoutée avec succès']);
}


    public function show($id)
    {
        $task = Task::find($id);
        if (!$task) {
            return response()->json(['error' => 'Tâche non trouvée'], 404);
        }
        return response()->json($task);
    }

    public function update(Request $request, $id)
    {
        $task = Task::find($id);
    
        if (!$task) {
            return response()->json(['error' => 'Tâche non trouvée'], 404);
        }
    
        // Met à jour uniquement les champs transmis
        $task->title = $request->input('title');
        $task->descriptionn = $request->input('descriptionn');
        $task->priority = $request->input('priority');
        $task->statuss = $request->input('statuss');
        $task->membres = $request->input('membres');
    
        if ($request->filled('deadline')) {
            $task->deadline = date('Y-m-d', strtotime($request->input('deadline')));
        }
    
        if ($request->filled('datemodif')) {
            $task->datemodif = date('Y-m-d H:i:s', strtotime($request->input('datemodif')));
        } else {
            $task->datemodif = now(); // Par défaut, on met la date actuelle
        }
    
        $task->save();
    
        return response()->json(['message' => 'Tâche mise à jour avec succès']);
    }
    

    public function destroy(Request $request)
    {
        $id = $request->input('id');
        $idp = $request->input('idp');
    
        if (!$id || !$idp) {
            return response()->json(['error' => 'Paramètres manquants'], 400);
        }
    
        // Chemin du dossier à supprimer
        $folderPath = public_path("uploads2/{$idp}/{$id}");
    
        if (is_dir($folderPath)) {
            $files = array_diff(scandir($folderPath), ['.', '..']);
            foreach ($files as $file) {
                unlink($folderPath . '/' . $file);
            }
            rmdir($folderPath); // Supprime le dossier après avoir vidé son contenu
        }
    
        // Supprimer la tâche
        $task = Task::find($id);
    
        if ($task) {
            $task->delete();
            return response()->json(['message' => 'Tâche supprimée avec succès']);
        } else {
            return response()->json(['error' => 'Tâche introuvable'], 404);
        }
    }
    
}
