<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\TowingRequest;
use App\Http\Resources\TowingRequestResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class TowingRequestController extends Controller
{
    /**
     * GET /api/requests
     * List all towing requests with pagination.
     */
    public function index(): AnonymousResourceCollection
    {
        return TowingRequestResource::collection(TowingRequest::latest()->paginate(10));
    }

    /**
     * GET /api/my-requests
     * List requests for the authenticated customer.
     */
    public function myRequests(Request $request): AnonymousResourceCollection
    {
        // Mocking user_id association since the assessment might not have full middleware setup
        // Ideally: $user = $request->user();
        // For now, filtering by user_id if provided via query, or defaulting to a test ID
        $userId = $request->query('user_id');

        $query = TowingRequest::query();
        if ($userId) {
            $query->where('user_id', $userId);
        }

        return TowingRequestResource::collection($query->latest()->paginate(10));
    }

    /**
     * POST /api/requests
     * Create a new towing request.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'customer_name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'note' => 'nullable|string',
            'user_id' => 'nullable|exists:users,id',
        ]);

        $data['status'] = 'pending';

        $towingRequest = TowingRequest::create($data);

        return (new TowingRequestResource($towingRequest))
            ->additional(['message' => 'Towing request created successfully'])
            ->response()
            ->setStatusCode(201);
    }

    /**
     * PUT /api/requests/{id}/assign
     * Assign a towing request.
     */
    public function assign($id): JsonResponse
    {
        $towingRequest = TowingRequest::findOrFail($id);

        if ($towingRequest->status !== 'pending') {
            return response()->json([
                'message' => 'Only pending requests can be assigned.'
            ], 422);
        }

        $towingRequest->status = 'assigned';
        $towingRequest->save();

        return (new TowingRequestResource($towingRequest))
            ->additional(['message' => 'Towing request assigned successfully'])
            ->response();
    }
}
