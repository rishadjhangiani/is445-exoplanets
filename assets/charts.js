document.querySelectorAll("[data-spec]").forEach(async (chart) => {
  try {
    await vegaEmbed(chart, chart.dataset.spec, {actions: false, renderer: "canvas"});
  } catch (error) {
    chart.textContent = "This chart could not be loaded. The data and analysis are linked below.";
    console.error(error);
  }
});
