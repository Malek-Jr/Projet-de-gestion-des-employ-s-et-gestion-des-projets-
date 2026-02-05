<?php
namespace App\Http\Controllers;

use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;
class CommentController extends Controller
{
    public function index($idp)
    {
       

        if ($idp == 0 || is_null($idp)) {
            $comments = Comment::all();
        } else {
            $comments = Comment::where('idp', $idp)
                               ->where('typ', 0)
                               ->get();
        }
    
        // Ajouter l'URL du fichier si disponible
        foreach ($comments as $comment) {
            if (!empty($comment->fichier_nom)) {
                $uploadPath = public_path("uploads2/{$idp}/" . $comment->fichier_nom);
                $comment->fichier_url = file_exists($uploadPath)
                    ? url("uploads2/{$idp}/" . $comment->fichier_nom)
                    : null;
            } else {
                $comment->fichier_url = null;
            }
        }
    
        return response()->json($comments, 200);
    
    }

    public function indexTache(Request $request)
{
    $idp = $request->input('idp');
    $idt = $request->input('ty'); // idt transmis dans ton code sous le nom 'ty'
    $typ = 2;

    // Si idp == 0, on récupère tous les commentaires de type 2
    if ($idp == 0 || is_null($idp)) {
        $comments = Comment::where('typ', $typ)->get();
    } else {
        // Sinon, on filtre par idp, idt et typ
        $comments = Comment::where('idp', $idp)
                           ->where('idt', $idt)
                           ->where('typ', $typ)
                           ->get();
    }

    // Ajouter l'URL du fichier s'il existe
    foreach ($comments as $comment) {
        if (!empty($comment->fichier_nom)) {
            $path = public_path("uploads2/{$idp}/{$idt}/" . $comment->fichier_nom);
            $comment->fichier_url = file_exists($path)
                ? url("uploads2/{$idp}/{$idt}/" . $comment->fichier_nom)
                : null;
        } else {
            $comment->fichier_url = null;
        }
    }

    return response()->json($comments, 200);
}


    public function store(Request $request)
    {
        $request->validate([
            'auteur' => 'required|string|max:255',
            'contenu' => 'nullable|string',
            'datepub' => 'nullable|date',
            'idp' => 'required|integer',
            'fichier' => 'nullable|file|mimes:jpg,jpeg,png,pdf,docx,txt|max:5120', // 5 MB max
        ]);
    
        $fichier_nom = null;
    
        // Gestion du fichier
        if ($request->hasFile('fichier') && $request->file('fichier')->isValid()) {
            $originalName = pathinfo($request->file('fichier')->getClientOriginalName(), PATHINFO_FILENAME);
            $extension = $request->file('fichier')->getClientOriginalExtension();
            $dateActuelle = now()->format('Y-m-d-H-i-s');
            $fichier_nom = $originalName . '_' . $dateActuelle . '.' . $extension;
            
            $dossier = public_path('uploads2/' . $request->idp);
            if (!File::exists($dossier)) {
                try {
                    File::makeDirectory($dossier, 0777, true);
                } catch (\Exception $e) {
                    dd("Erreur création dossier: " . $e->getMessage());
                }
            }
            
    
            $request->file('fichier')->move($dossier, $fichier_nom);
        }
    
        // Enregistrement du commentaire
        $comment = Comment::create([
            'auteur' => $request->auteur,
            'contenu' => $request->contenu,
            'datepub' => $request->datepub ?? now(),
            'idp' => $request->idp,
            'fichier_nom' => $fichier_nom,
        ]);
    
        return response()->json([
            'success' => true,
            'message' => 'Commentaire ajouté avec succès',
            'data' => $comment
        ], 201);
    }

    public function storeTache(Request $request)
{
    $request->validate([
        'auteur' => 'required|string|max:255',
        'contenu' => 'nullable|string',
        'datepub' => 'nullable|date',
        'idp' => 'required|integer',
        'idt' => 'required|integer',
        'fichier' => 'nullable|file|mimes:jpg,jpeg,png,pdf,docx,txt|max:5120', // 5 MB max
    ]);

    $fichier_nom = null;

    // Traitement du fichier s'il existe
    if ($request->hasFile('fichier') && $request->file('fichier')->isValid()) {
        $originalName = pathinfo($request->file('fichier')->getClientOriginalName(), PATHINFO_FILENAME);
        $extension = $request->file('fichier')->getClientOriginalExtension();
        $dateActuelle = now()->format('Y-m-d-H-i-s');
        $fichier_nom = $originalName . '_' . $dateActuelle . '.' . $extension;

        // Crée le dossier dynamique uploads2/{idp}/{idt}
        $dossier = public_path("uploads2/{$request->idp}/{$request->idt}");
        if (!File::exists($dossier)) {
            File::makeDirectory($dossier, 0777, true);
        }

        $request->file('fichier')->move($dossier, $fichier_nom);
    }

    // Création du commentaire avec typ = 2
    $comment = Comment::create([
        'auteur' => $request->auteur,
        'contenu' => $request->contenu,
        'datepub' => $request->datepub ?? now(),
        'idp' => $request->idp,
        'idt' => $request->idt,
        'fichier_nom' => $fichier_nom,
        'typ' => 2,
    ]);

    return response()->json([
        'success' => true,
        'message' => 'Commentaire ajouté avec succès',
        'data' => $comment,
    ], 201);
}

    public function show($id)
    {
        return Comment::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $comment = Comment::findOrFail($id);
        $comment->update($request->all());
        return response()->json($comment);
    }

    public function destroy(Request $request)
    {
        $idc = $request->input('idc');
        $idp = $request->input('idp');
    
        if (!$idc || !$idp) {
            return response()->json(['error' => 'Paramètres manquants'], 400);
        }
    
        $deleted = Comment::where('idc', $idc)
                          ->where('idp', $idp)
                          ->delete();
    
        if ($deleted) {
            return response()->json(['message' => 'Commentaire supprimé avec succès']);
        } else {
            return response()->json(['error' => 'Erreur lors de la suppression'], 500);
        }
    }

    public function destroyTache(Request $request)
{
    $idc = $request->input('idc');
    $idp = $request->input('idp');

    if (!$idc || !$idp) {
        return response()->json(['error' => 'Paramètres manquants'], 400);
    }

    // typ = 2 comme dans le script PHP original
    $deleted = Comment::where('idc', $idc)
                      ->where('idp', $idp)
                      ->where('typ', 2)
                      ->delete();

    if ($deleted) {
        return response()->json(['message' => 'Commentaire supprimé avec succès']);
    } else {
        return response()->json(['error' => 'Erreur lors de la suppression'], 500);
    }
}


public function count(Request $request)
    {
       

        $id = $request->input('idp');

        // Vérifie que l'ID est fourni
        if (is_null($id)) {
            return response()->json(['error' => 'ID du projet non fourni'], 400);
        }

        try {
            // Compter les commentaires avec Eloquent
            $nbComments = Comment::where('idp', $id)->count();

            return response()->json([
                'idp' => $id,
                'nb_comments' => $nbComments
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Erreur lors de la récupération des données',
                'details' => $e->getMessage()
            ], 500);
        }
    }
}
