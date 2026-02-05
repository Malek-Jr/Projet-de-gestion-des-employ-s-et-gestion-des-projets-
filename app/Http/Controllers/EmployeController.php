<?php

namespace App\Http\Controllers;

use App\Models\Activite;
use App\Models\Comment;
use Illuminate\Http\Request;
use App\Models\Employe;
use App\Models\Historic;
use App\Models\User;

class EmployeController extends Controller
{
    // GET /api/employes
    public function index()
    {
        return Employe::all();
    }

    // GET /api/employes/{id}
    public function show($id)
    {
        $employe = Employe::find($id);
        if (!$employe) {
            return response()->json(['message' => 'Employé non trouvé'], 404);
        }
        return $employe;
    }

    // POST /api/employes
    public function store(Request $request)
    {
          // Création manuelle de l'objet Employe
    $employe = new Employe();
    $employe->identi    = $request->input('identi');
    $employe->nom       = $request->input('nom');
    $employe->prenom    = $request->input('prenom');
    $employe->mdp       = $request->input('mdp');
    $employe->fonction  = $request->input('fonction');
    $employe->auteur    = $request->input('auteur');
    $employe->email     = $request->input('email');

    // Gestion des dates
    if ($request->filled('datecre')) {
        $employe->datecre = date('Y-m-d H:i:s', strtotime($request->input('datecre')));
    }

    if ($request->filled('datemodif')) {
        $employe->datemodif = date('Y-m-d H:i:s', strtotime($request->input('datemodif')));
    }

    // Sauvegarde
    $employe->save();

    return response()->json(['message' => 'Employé créé avec succès', 'employe' => $employe]);
}

    // PUT /api/employes/{id}
    public function update(Request $request, $id)
    {
        $employe = Employe::find($id);
        if (!$employe) {
            return response()->json(['message' => 'Employé non trouvé'], 404);
        }

        $validated = $request->validate([
            'identi'     => 'sometimes|string|max:255',
            'nom'        => 'sometimes|string|max:255',
            'prenom'     => 'sometimes|string|max:255',
            'mdp'        => 'sometimes|string|max:255',
            'fonction'   => 'sometimes|string|max:255',
            'datecre'    => 'nullable|date',
            'datemodif'  => 'nullable|date',
            'auteur'     => 'nullable|string|max:255',
            'email'      => 'sometimes|email|max:255',
        ]);

        $employe->update($validated);

        return response()->json(['message' => 'Employé mis à jour', 'employe' => $employe]);
    }

    // DELETE /api/employes/{id}
    public function destroy($id)
    {
        $employe = Employe::find($id);
        if (!$employe) {
            return response()->json(['message' => 'Employé non trouvé']);
        }

        $employe->delete();

        return response()->json(['message' => 'Employé supprimé']);
    }



    public function mettreAJourActivite(Request $request)
    {
        $id = $request->input('id');

        if (!$id) {
            return response()->json(['error' => 'Paramètres manquants'], 400);
        }

        // 1. Récupération du nom complet de l'utilisateur
        $user = User::where('identi', $id)->first();
        if (!$user) {
            return response()->json(['error' => 'Utilisateur non trouvé'], 404);
        }

        $nomComplet = $user->nom . ' ' . $user->prenom;
        $typeH = "Ouverture d'une session";

        // 2. Nombre d'ouvertures de session
        $nbac = Historic::where('typeh', $typeH)
                        ->where('emp', $nomComplet)
                        ->count();

        // 3. Nombre de commentaires
        $nbcom = Comment::where('auteur', $nomComplet)->count();

        // 4. Vérifie si une activité existe déjà
        $activite = Activite::where('id', $id)->first();;

        if (!$activite) {
            // Création d'une nouvelle ligne si non existante
            Activite::create([
                'id' => $id,
                'nbcom' => $nbcom,
                'nbac' => $nbac
            ]);
        } else {
            // Mise à jour si existante
            $activite->nbcom = $nbcom;
            $activite->nbac = $nbac;
            $activite->save();
        }

        return response()->json([
            'message' => 'Activité mise à jour avec succès',
            'id' => $id,
            'nbcom' => $nbcom,
            'nbac' => $nbac
        ]);
    }






}