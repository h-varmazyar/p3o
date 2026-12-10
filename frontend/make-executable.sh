#!/bin/bash
chmod +x deploy-docker.sh
echo "Made deploy-docker.sh executable"

import { promises as fs } from 'fs';

async function makeExecutable() {
  try {
    await fs.chmod('deploy.sh', 0o755);
    console.log('Made deploy.sh executable');
  } catch (error) {
    console.error('Error making file executable:', error);
  }
}

makeExecutable();
