// Editorial review dates are independent of GitHub metric collection dates.
export const comparisonGuides: Record<string, {
  topic: string; reviewed: string; description: string; distinction: string; trial: string;
  sources: { name: string; url: string }[];
}> = {
  'mimiclaw-vs-zclaw': {
    topic: 'ESP32 board requirements',
    reviewed: '2026-12-12',
    description: 'Compare MimiClaw and zclaw for ESP32 boards. Check flash and PSRAM requirements, Telegram support and where each agent runs its model.',
    distinction: 'Check the board label first. MimiClaw’s quick start calls for an ESP32-S3 with 16 MB of flash and 8 MB of PSRAM. Its firmware keeps memory on the board and sends selected context to a remote model. The zclaw project lists ESP32, C3, S3 and C6 targets. It can reach an Ollama server on another machine. Its 888 KiB figure is a firmware size target, so comparing it directly with MimiClaw’s flash requirement would be misleading.',
    trial: 'On a compatible board, send a made-up device name over Telegram and ask the assistant to remember it. Restart the board and ask for the name in a fresh chat. Check what survived the restart and which computer or model service had to be reachable for the reply.',
    sources: [
      { name: 'MimiClaw hardware and model requirements', url: 'https://github.com/memovai/mimiclaw#quick-start' },
      { name: 'zclaw supported boards and provisioning', url: 'https://github.com/tnm/zclaw#quick-start' },
    ],
  },
  'astrbot-vs-langbot': {
    topic: 'Group chat and tools',
    reviewed: '2026-12-12',
    description: 'Compare AstrBot and LangBot for a group chat. Check messaging support, knowledge sources, tool access and how to test answers in a private room.',
    distinction: 'Both can bring an assistant into a group chat. Start with LangBot if the first job is answering questions from a shared knowledge base or routing work into an existing workflow. Start with AstrBot if you want to configure plugins and run agent tools in a separate sandbox. Check the adapter for your chat service first. A supported channel alone tells you little about which files or tools a participant can access.',
    trial: 'Create a private room with two test participants. Give the agent a short club handbook and a dated correction. Ask each participant to request the current meeting time and its source. Then ask about an event missing from the handbook. Check whether the bot cites the correction and flags the missing information.',
    sources: [
      { name: 'LangBot channels and workflows', url: 'https://github.com/langbot-app/LangBot#readme' },
      { name: 'AstrBot agent sandbox guide', url: 'https://docs.astrbot.app/en/use/astrbot-agent-sandbox.html' },
    ],
  },
  'hermes-vs-nanoclaw': {
    topic: 'Skills and containers',
    reviewed: '2026-11-27',
    description: 'Compare Hermes Agent’s reusable skills and memory with NanoClaw’s per-agent containers: setup, chat workflows, model access and a practical trial.',
    distinction: 'Hermes emphasizes carrying experience between tasks through persistent memory and reusable skills. NanoClaw emphasizes running each agent in its own container and connecting those agents to messaging channels. Its current documentation supports a choice of agent harness, including Claude Code and Codex. Start with Hermes when continuity across recurring work is the priority; start with NanoClaw when separate agent workspaces are central to your workflow. Container isolation still depends on the files, credentials and tools you grant access to.',
    trial: 'Give each agent the same sample weekly briefing. Ask Hermes to remember a formatting preference and reuse it in a new session. In NanoClaw, configure two test groups and verify that each uses its own instructions and workspace. Compare the output and the setup effort before connecting real accounts.',
    sources: [
      { name: 'Hermes documentation and quick start', url: 'https://github.com/NousResearch/hermes-agent#readme' },
      { name: 'NanoClaw setup and container model', url: 'https://github.com/nanocoai/nanoclaw#readme' },
    ],
  },
  'hermes-vs-nanobot': {
    topic: 'Setup, memory and skills',
    reviewed: '2026-12-12',
    description: 'Choose Hermes Agent for reusable skills or Nanobot for a browser workspace. Compare setup, memory, model options and the same two-session file task.',
    distinction: 'Hermes can turn a procedure into a skill, then refine it as you use it. That helps when a weekly report needs the same checks every time. Nanobot packages its browser workspace and terminal interface with a Python gateway. Its install guide calls for Python 3.11 or newer and a model provider or local model server. You can start with a folder of notes and inspect the files in the browser before adding a chat channel.',
    trial: 'Give each agent a file containing “Maya owns the draft. Due Friday. Budget undecided.” Ask for a checklist and a separate list of open questions. In a fresh session, replace Friday with Monday and ask for the same format. A useful result keeps the format, changes the deadline and leaves the budget open. Check whether you had to restate any instructions.',
    sources: [
      { name: 'Hermes memory and skills overview', url: 'https://github.com/NousResearch/hermes-agent#readme' },
      { name: 'Nanobot browser and terminal quick start', url: 'https://github.com/HKUDS/nanobot#readme' },
    ],
  },
  'nanobot-vs-zeroclaw': {
    topic: 'Python or Rust',
    reviewed: '2026-11-27',
    description: 'Nanobot vs ZeroClaw: compare a Python assistant with a browser workbench against a Rust agent runtime, including setup, models and first tasks.',
    distinction: 'Nanobot’s documented starting point is a browser workbench, with a terminal interface available too. ZeroClaw ships as a Rust binary with a guided quickstart and service commands for background operation. Both connect models to tools and chat channels. Nanobot is a useful starting point if you want to manage a file task in a browser; ZeroClaw suits someone who wants to configure an agent runtime and run it as a service. The implementation language alone does not establish which will complete your tasks faster.',
    trial: 'Connect the same supported model and ask both agents to summarize a sample text file into a second file. Compare permissions, output quality and model usage. If you need an always-on assistant, repeat after restarting the host and verify that the configured service and chat channel recover.',
    sources: [
      { name: 'Nanobot installation and first file task', url: 'https://github.com/HKUDS/nanobot#readme' },
      { name: 'ZeroClaw quickstart and service setup', url: 'https://github.com/zeroclaw-labs/zeroclaw#readme' },
    ],
  },
};
