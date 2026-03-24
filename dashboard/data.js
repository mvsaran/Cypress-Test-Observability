const OBSERVABILITY_DATA = {
  "totalRuns": 6,
  "lastRun": {
    "journeyName": "tracks journey",
    "startTime": 1774272707892,
    "totalTime": 4505,
    "steps": [
      {
        "name": "Visit",
        "startTime": 1774272707927,
        "endTime": 1774272708205,
        "duration": 278,
        "status": "passed"
      },
      {
        "name": "Search",
        "startTime": 1774272708207,
        "endTime": 1774272708468,
        "duration": 261,
        "status": "passed"
      },
      {
        "name": "Product",
        "startTime": 1774272708469,
        "endTime": 1774272711388,
        "duration": 2919,
        "status": "passed"
      },
      {
        "name": "Cart",
        "startTime": 1774272711390,
        "endTime": 1774272711493,
        "duration": 103,
        "status": "passed"
      },
      {
        "name": "Checkout",
        "startTime": 1774272711494,
        "endTime": 1774272712359,
        "duration": 865,
        "status": "passed"
      }
    ],
    "commands": [
      {
        "id": "ch-http://localhost:3000-1-cmd-1",
        "name": "intercept",
        "selector": "*",
        "startTime": 1774272707897,
        "endTime": 1774272707917,
        "duration": 20,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-3-cmd-3",
        "name": "visit",
        "selector": "/",
        "startTime": 1774272707932,
        "endTime": 1774272708205,
        "duration": 273,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-6-cmd-6",
        "name": "get",
        "selector": "[data-testid=search]",
        "startTime": 1774272708209,
        "endTime": 1774272708217,
        "duration": 8,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-6-cmd-7",
        "name": "type",
        "selector": "Shoes{enter}",
        "startTime": 1774272708217,
        "endTime": 1774272708467,
        "duration": 250,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-9-cmd-10",
        "name": "measureClickableTime",
        "selector": "[data-testid=product]:first",
        "startTime": 1774272708470,
        "endTime": 1774272708471,
        "duration": 1,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-26-cmd-32",
        "name": "get",
        "selector": "[data-testid=product]:first",
        "startTime": 1774272708471,
        "endTime": 1774272711271,
        "duration": 2800,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-10-cmd-11",
        "name": "get",
        "selector": "[data-testid=product]",
        "startTime": 1774272711273,
        "endTime": 1774272711276,
        "duration": 3,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-10-cmd-12",
        "name": "first",
        "selector": null,
        "startTime": 1774272711276,
        "endTime": 1774272711280,
        "duration": 4,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-10-cmd-13",
        "name": "click",
        "selector": null,
        "startTime": 1774272711280,
        "endTime": 1774272711387,
        "duration": 107,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-13-cmd-16",
        "name": "measureClickableTime",
        "selector": "[data-testid=add-cart]",
        "startTime": 1774272711391,
        "endTime": 1774272711392,
        "duration": 1,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-29-cmd-38",
        "name": "get",
        "selector": "[data-testid=add-cart]",
        "startTime": 1774272711392,
        "endTime": 1774272711398,
        "duration": 6,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-14-cmd-17",
        "name": "get",
        "selector": "[data-testid=add-cart]",
        "startTime": 1774272711398,
        "endTime": 1774272711400,
        "duration": 2,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-14-cmd-18",
        "name": "click",
        "selector": null,
        "startTime": 1774272711400,
        "endTime": 1774272711492,
        "duration": 92,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-17-cmd-21",
        "name": "measureClickableTime",
        "selector": "[data-testid=checkout]",
        "startTime": 1774272711495,
        "endTime": 1774272711496,
        "duration": 1,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-32-cmd-44",
        "name": "get",
        "selector": "[data-testid=checkout]",
        "startTime": 1774272711496,
        "endTime": 1774272712266,
        "duration": 770,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-18-cmd-22",
        "name": "get",
        "selector": "[data-testid=checkout]",
        "startTime": 1774272712266,
        "endTime": 1774272712267,
        "duration": 1,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-18-cmd-23",
        "name": "click",
        "selector": null,
        "startTime": 1774272712267,
        "endTime": 1774272712353,
        "duration": 86,
        "status": "passed"
      },
      {
        "id": "ch-http://localhost:3000-19-cmd-24",
        "name": "get",
        "selector": "#result-message",
        "startTime": 1774272712353,
        "endTime": 1774272712358,
        "duration": 5,
        "status": "passed"
      }
    ],
    "network": [
      {
        "url": "http://localhost:3000/api/products?q=Shoes",
        "method": "GET",
        "status": 200,
        "startTime": 1774272708402,
        "endTime": 1774272711242,
        "duration": 2840,
        "failed": false
      }
    ],
    "uiMetrics": [
      {
        "selector": "[data-testid=product]:first",
        "metric": "clickable",
        "duration": 2802
      },
      {
        "selector": "[data-testid=add-cart]",
        "metric": "clickable",
        "duration": 7
      },
      {
        "selector": "[data-testid=checkout]",
        "metric": "clickable",
        "duration": 771
      }
    ],
    "status": "Passed",
    "failureReason": null
  },
  "steps": [
    {
      "name": "Visit",
      "avgDuration": 283,
      "stability": 100,
      "passes": 6,
      "fails": 0
    },
    {
      "name": "Search",
      "avgDuration": 252,
      "stability": 100,
      "passes": 6,
      "fails": 0
    },
    {
      "name": "Product",
      "avgDuration": 2485,
      "stability": 100,
      "passes": 6,
      "fails": 0
    },
    {
      "name": "Cart",
      "avgDuration": 97,
      "stability": 100,
      "passes": 6,
      "fails": 0
    },
    {
      "name": "Checkout",
      "avgDuration": 864,
      "stability": 100,
      "passes": 6,
      "fails": 0
    }
  ],
  "network": [
    {
      "endpoint": "GET http://localhost:3000/api/products",
      "avgDuration": 2415,
      "fails": 0
    }
  ]
};