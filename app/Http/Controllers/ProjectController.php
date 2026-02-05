<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Project;

use Carbon\Carbon;
class ProjectController extends Controller
{
    public function index()
    {
        return Project::all();
    }
    public function store(Request $request)
    {
        $project = new Project();
    
        $project->nomp = $request->input('nomp');
        $project->descr = $request->input('descr');
        $project->dated = date('Y-m-d', strtotime($request->input('dated')));
        $project->datef = date('Y-m-d', strtotime($request->input('datef')));
        $project->etat = $request->input('etat');
       
        $project->auteurp = $request->input('auteurp');
        $project->membres = $request->input('membres');
        if ($request->filled('datecrep')) {
            $project->datecrep = date('Y-m-d H:i:s', strtotime($request->input('datecrep')));
        }
    
        if ($request->filled('datemodifp')) {
            $project->datemodifp = date('Y-m-d H:i:s', strtotime($request->input('datemodifp')));
        }
        $project->save();
    
        return response()->json(['message' => 'Projet ajouté avec succès']);
    }
    


public function update(Request $request, $id)
{
    $project = Project::findOrFail($id);

    // Mise à jour manuelle des champs
    $project->nomp = $request->input('nomp');
    $project->descr = $request->input('descr');
    $project->dated = $request->filled('dated') ? date('Y-m-d', strtotime($request->input('dated'))) : $project->dated;
    $project->datef = $request->filled('datef') ? date('Y-m-d', strtotime($request->input('datef'))) : $project->datef;
    $project->etat = $request->input('etat');
    $project->auteurp = $request->input('auteurp');
    $project->membres = $request->input('membres');

    // Conversion correcte des champs datetime ISO
    if ($request->filled('datecrep')) {
        $project->datecrep = Carbon::parse($request->input('datecrep'))->toDateTimeString();
    }

    if ($request->filled('datemodifp')) {
        $project->datemodifp = Carbon::parse($request->input('datemodifp'))->toDateTimeString();
    }

    $project->save();

    return response()->json(['message' => 'Projet mis à jour', 'project' => $project]);
}


    public function destroy($id)
    {
        Project::destroy($id);
        return response()->json(['message' => 'Projet supprimé']);
    }

    public function show($id)
    {
        return Project::findOrFail($id);
    }
}
