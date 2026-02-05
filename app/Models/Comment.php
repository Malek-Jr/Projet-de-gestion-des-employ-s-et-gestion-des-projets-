<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    protected $table = 'comments';

    protected $primaryKey = 'idc';

    public $timestamps = false;

    protected $fillable = [
        'idp',
        'auteur',
        'contenu',
        'datepub',
        'fichier_nom',
        'idt',
        'typ'
    ];

    protected $casts = [
        'datepub' => 'datetime',
    ];
}
