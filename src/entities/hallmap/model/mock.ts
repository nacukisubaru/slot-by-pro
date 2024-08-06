export const resourceStateMock = [
    {
        "id": 1,
        "name": "101",
        "is_active": true,
        "state": "free",
        "booked": 2
    },
    {
        "id": 2,
        "name": "102",
        "is_active": true,
        "state": "free",
        "booked": 1
    },
    {
        "id": 3,
        "name": "103",
        "is_active": false,
        "state": "free",
        "booked": 0
    },
    {
        "id": 4,
        "name": "104",
        "is_active": true,
        "state": "free",
        "booked": 2
    },
    {
        "id": 5,
        "name": "105",
        "is_active": true,
        "state": "free",
        "booked": 2
    },
    {
        "id": 6,
        "name": "106",
        "is_active": true,
        "state": "free",
        "booked": 2
    },
    {
        "id": 7,
        "name": "107",
        "is_active": true,
        "state": "free",
        "booked": 2
    },
    {
        "id": 8,
        "name": "108",
        "is_active": true,
        "state": "free",
        "booked": 2
    },
    {
        "id": 9,
        "name": "109",
        "is_active": true,
        "state": "free",
        "booked": 2
    },
    {
        "id": 10,
        "name": "110",
        "is_active": true,
        "state": "free",
        "booked": 2
    }
];

import { HallmapResources, ResourceTypeResponce, ResourceResponce, LayoutItemResponce } from './types'; // Проверьте правильность пути

const mockResourcesResponse: ResourceResponce = {
    next: null,
    results: [
        {
            id: 1,
            uid: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
            name: "101",
            is_active: true,
            notes: "Ближайшее расположение к окну",
            use_by: "2024-08-01T09:00:00.000Z",
            resource_type: 1,
            place: 1
        },
        {
            id: 2,
            uid: "3fa85f64-5717-4562-b3fc-2c963f66afa7",
            name: "102",
            is_active: true,
            notes: "Рядом с дверью",
            use_by: "2024-08-01T09:00:00.000Z",
            resource_type: 1,
            place: 2
        }
    ]
};

const mockResourceTypesResponse: ResourceTypeResponce = {
    next: null,
    results: [
        {
            id: 1,
            name: "Обычный стол",
            capacity: 4,
            size: "M", // Размер теперь 'S', 'M', 'L', 'XL'
            form: "round"
        },
        {
            id: 2,
            name: "VIP стол",
            capacity: 2,
            size: "S",
            form: "rectangular"
        }
    ]
};

const mockLayoutItemsResponse: LayoutItemResponce = {
    next: null,
    results: [
        {
            id: 1,
            config: { x: 10, y: 20 }, // Первый стол
            layout: 1,
            resource: 1
        },
        {
            id: 2,
            config: { x: 100, y: 500 }, // Второй стол, более разбросан
            layout: 1,
            resource: 2
        }
    ]
};

export const mockHallmapResources: HallmapResources = {
    resources: mockResourcesResponse.results,
    resourceTypes: mockResourceTypesResponse.results,
    layoutItems: mockLayoutItemsResponse.results
};