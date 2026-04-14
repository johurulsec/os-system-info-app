async function getInfo() {
  const outputElement = document.getElementById('output');

  try {
    const result = await window.api.getSystemInfo();
    const output = {};

    result.split(/\r?\n/).forEach((line) => {
      const separatorIndex = line.indexOf(':');
      if (separatorIndex === -1) {
        return;
      }

      const key = line.slice(0, separatorIndex).trim();
      const value = line.slice(separatorIndex + 1).trim();

      if (key && value) {
        output[key] = value;
      }
    });

    outputElement.innerText =
      `CPU Usage: ${output.CPU_USAGE ?? 'N/A'}%\n` +
      `RAM Used: ${output.RAM_USED_MB ?? 'N/A'} MB\n` +
      `RAM Total: ${output.RAM_TOTAL_MB ?? 'N/A'} MB`;
  } catch (error) {
    outputElement.innerText = `Error: ${error.message}`;
  }
}
