<?php

use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\ProjectController;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use Illuminate\Support\Facades\Route;

// Public API endpoints
Route::post('/api/admin/login', [AdminAuthController::class, 'login'])->middleware('throttle:10,1');
Route::get('/api/admin/check', [AdminAuthController::class, 'check']);

// Protected Admin API endpoints
Route::middleware('auth')->group(function () {
    Route::get('/api/admin/projects', [ProjectController::class, 'index']);
    Route::post('/api/admin/logout', [AdminAuthController::class, 'logout']);
    Route::post('/api/admin/change-password', [AdminAuthController::class, 'updatePassword']);
    Route::post('/api/admin/projects/upload-image', [ProjectController::class, 'uploadImage']);
    Route::post('/api/admin/projects', [ProjectController::class, 'store']);
    Route::match(['put', 'post'], '/api/admin/projects/{project}', [ProjectController::class, 'update']);
    Route::match(['delete', 'post'], '/api/admin/projects/{project}', [ProjectController::class, 'destroy']);
});

// Single Page Application (SPA) Catch-all Route
Route::get('/{any?}', function () {
    try {
        $projects = ProjectResource::collection(
            Project::orderBy('order', 'asc')->latest()->get()
        )->resolve();
    } catch (Throwable) {
        $projects = [];
    }

    return view('welcome', compact('projects'));
})->where('any', '^(?!api).*$');
