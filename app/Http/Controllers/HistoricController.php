<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Historic;
use App\Http\Middleware\CustomCsrfMiddleware;
class HistoricController extends Controller
{
    public function __construct()
{
   
}

public function store(Request $request)
{
    $historic = new Historic();
    $historic->typeh = $request->input('typeh');
    $historic->descr = $request->input('descr');
    $historic->emp = $request->input('emp');

    // Conversion de dateh
    $historic->dateh = date('Y-m-d H:i:s', strtotime($request->input('dateh')));

    $historic->save();

    return response()->json(['message' => 'Enregistré avec succès']);
}

public function index()
{
    $data = Historic::all();
    return response()->json($data);
}

}
