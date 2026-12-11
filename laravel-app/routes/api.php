<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/users', function () {
    return \App\Models\User::all();
});

Route::get('/v1/users', function () {
    return \App\Models\User::all();
});
