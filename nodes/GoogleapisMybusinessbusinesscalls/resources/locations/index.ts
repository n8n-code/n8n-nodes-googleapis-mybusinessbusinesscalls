import type { INodeProperties } from 'n8n-workflow';

export const locationsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					]
				}
			},
			"options": [
				{
					"name": "Mybusinessbusinesscalls Locations Get Businesscallssettings",
					"value": "Mybusinessbusinesscalls Locations Get Businesscallssettings",
					"action": "Mybusinessbusinesscalls Locations Get Businesscallssettings",
					"description": "Returns the Business calls settings resource for the given location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Mybusinessbusinesscalls Locations Update Businesscallssettings",
					"value": "Mybusinessbusinesscalls Locations Update Businesscallssettings",
					"action": "Mybusinessbusinesscalls Locations Update Businesscallssettings",
					"description": "Updates the Business call settings for the specified location.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Mybusinessbusinesscalls Locations Businesscallsinsights List",
					"value": "Mybusinessbusinesscalls Locations Businesscallsinsights List",
					"action": "Mybusinessbusinesscalls Locations Businesscallsinsights List",
					"description": "Returns insights for Business calls for a location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/businesscallsinsights"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Get Businesscallssettings"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The BusinessCallsSettings to get. The `name` field is used to identify the business call settings to get. Format: locations/{location_id}/businesscallssettings.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Get Businesscallssettings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Update Businesscallssettings"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. The resource name of the calls settings. Format: locations/{location}/businesscallssettings",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Update Businesscallssettings"
					]
				}
			}
		},
		{
			"displayName": "Update Mask",
			"name": "updateMask",
			"description": "Required. The list of fields to update.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updateMask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Update Businesscallssettings"
					]
				}
			}
		},
		{
			"displayName": "Calls State",
			"name": "callsState",
			"type": "options",
			"default": "CALLS_STATE_UNSPECIFIED",
			"description": "Required. The state of this location's enrollment in Business calls.",
			"options": [
				{
					"name": "CALLS STATE UNSPECIFIED",
					"value": "CALLS_STATE_UNSPECIFIED"
				},
				{
					"name": "ENABLED",
					"value": "ENABLED"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "callsState",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Update Businesscallssettings"
					]
				}
			}
		},
		{
			"displayName": "Consent Time",
			"name": "consentTime",
			"type": "string",
			"default": "",
			"description": "Input only. Time when the end user provided consent to the API user to enable business calls.",
			"routing": {
				"send": {
					"property": "consentTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Update Businesscallssettings"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Required. The resource name of the calls settings. Format: locations/{location}/businesscallssettings",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Update Businesscallssettings"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/businesscallsinsights",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Businesscallsinsights List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. The parent location to fetch calls insights for. Format: locations/{location_id}",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Businesscallsinsights List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Optional. A filter constraining the calls insights to return. The response includes only entries that match the filter. If the MetricType is not provided, AGGREGATE_COUNT is returned. If no end_date is provided, the last date for which data is available is used. If no start_date is provided, we will default to the first date for which data is available, which is currently 6 months. If start_date is before the date when data is available, data is returned starting from the date when it is available. At this time we support following filters. 1. start_date=\"DATE\" where date is in YYYY-MM-DD format. 2. end_date=\"DATE\" where date is in YYYY-MM-DD format. 3. metric_type=XYZ where XYZ is a valid MetricType. 4. Conjunctions(AND) of all of the above. e.g., \"start_date=2021-08-01 AND end_date=2021-08-10 AND metric_type=AGGREGATE_COUNT\" The AGGREGATE_COUNT metric_type ignores the DD part of the date.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Businesscallsinsights List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Optional. The maximum number of BusinessCallsInsights to return. If unspecified, at most 20 will be returned. Some of the metric_types(e.g, AGGREGATE_COUNT) returns a single page. For these metrics, the page_size is ignored.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Businesscallsinsights List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Optional. A page token, received from a previous `ListBusinessCallsInsights` call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to `ListBusinessCallsInsights` must match the call that provided the page token. Some of the metric_types (e.g, AGGREGATE_COUNT) returns a single page. For these metrics, the pake_token is ignored.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessbusinesscalls Locations Businesscallsinsights List"
					]
				}
			}
		},
];
