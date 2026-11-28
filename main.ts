import axios from 'axios';
import fs from 'fs';
import path from 'path';

const API_URL = 'https://make.fun/api/competitions/token-radar-01/requirements';
const SNAPSHOT_FILE = path.join(__dirname, 'defillama_snapshot.json');
const OUTPUT_FILE = path.join(__dirname, 'token_radar_output.json');

interface Protocol {
    name: string;
    tokenRecorded: boolean;
    impliedValue: number;
    farmSteps: string[];
}

async function fetchSnapshot(): Promise<Protocol[]> {
    const response = await axios.get(API_URL);
    return response.data.protocols;
}

function rankProtocols(protocols: Protocol[]): Protocol[] {
    return protocols.sort((a, b) => b.impliedValue - a.impliedValue);
}

function filterProtocols(protocols: Protocol[]): { recorded: Protocol[], notRecorded: Protocol[] } {
    const recorded = protocols.filter(protocol => protocol.tokenRecorded);
    const notRecorded = protocols.filter(protocol => !protocol.tokenRecorded);
    return { recorded, notRecorded };
}

function generateOutput(protocols: Protocol[]): void {
    const outputData = {
        timestamp: new Date().toISOString(),
        protocols: protocols.map(protocol => ({
            name: protocol.name,
            impliedValue: protocol.impliedValue,
            farmSteps: protocol.farmSteps
        }))
    };
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(outputData, null, 2));
}

async function main() {
    try {
        const protocols = await fetchSnapshot();
        const rankedProtocols = rankProtocols(protocols);
        const { recorded, notRecorded } = filterProtocols(rankedProtocols);
        
        console.log('Recorded Protocols:', recorded);
        console.log('Not Recorded Protocols:', notRecorded);
        
        generateOutput(rankedProtocols);
        console.log(`Output generated at: ${OUTPUT_FILE}`);
    } catch (error) {
        console.error('Error fetching or processing snapshot:', error);
    }
}

main();