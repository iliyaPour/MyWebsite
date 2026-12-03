<?php

namespace App\Http\Resources;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Project
 */
class ProjectResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'category' => $this->category,
            'categoryLabel' => $this->category_label,
            'icon' => $this->icon,
            'image' => $this->image,
            'shortDesc' => $this->short_desc,
            'fullDesc' => $this->full_desc,
            'features' => $this->features ?? [],
            'tags' => $this->tags ?? [],
            'hostedUrl' => $this->hosted_url,
            'githubUrl' => $this->github_url,
            'gradient' => $this->gradient,
            'order' => $this->order,
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
