import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { locationsDescription } from './resources/locations';

export class GoogleapisMybusinessbusinesscalls implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Mybusinessbusinesscalls',
		name: 'N8nDevGoogleapisMybusinessbusinesscalls',
		icon: { light: 'file:./googleapis-mybusinessbusinesscalls.svg', dark: 'file:./googleapis-mybusinessbusinesscalls.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Business Calls API manages location call data and collects insights like missed call counts.',
		defaults: { name: 'Googleapis Mybusinessbusinesscalls' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisMybusinessbusinesscallsApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Locations",
					"value": "Locations",
					"description": ""
				}
			],
			"default": ""
		},
		...locationsDescription
		],
	};
}
