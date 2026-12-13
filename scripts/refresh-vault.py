"""Fetch on this Mac via Agent Vault on VM 108, then validate and apply the public snapshot locally."""
import json
import pathlib
import os
import shutil
import sys
import subprocess
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
WRAPPER = pathlib.Path.home() / '.agents/skills/agent-vault-cli/scripts/vault_run.py'


def run(argv, **kwargs):
    return subprocess.run(argv, cwd=ROOT, check=True, **kwargs)


def main():
    if not WRAPPER.is_file():
        raise SystemExit('Agent Vault wrapper is missing; see DEPLOYMENT.md.')
    projects = run(['node', '--input-type=module', '-e',
                    "import {loadProjectFiles} from './src/lib/project-loader.js'; console.log(JSON.stringify(loadProjectFiles().map(p=>p.github).filter(Boolean)))"],
                   capture_output=True, text=True).stdout.strip()
    json.loads(projects)
    retained = ROOT / 'src/data/generated/github-snapshot.json'
    retained.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='.shelldex-', dir=retained.parent) as directory:
        snapshot = pathlib.Path(directory) / 'snapshot.json'
        if retained.exists():
            shutil.copyfile(retained, snapshot)
        run([sys.executable, str(WRAPPER), '--', sys.executable,
             str(ROOT / 'scripts/fetch-github-snapshot.py'), projects, str(snapshot)])
        # Retain partial inputs for retry; the existing enricher validates before applying.
        os.replace(snapshot, retained)
        run(['pnpm', 'run', 'enrich', '--snapshot', str(retained)])


if __name__ == '__main__':
    main()
