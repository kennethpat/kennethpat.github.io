(() => {
  const root = document.currentScript.previousElementSibling;
  if (!root) return;

  const makeFormatter = (timeZone) => {
    const options = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    };
    if (timeZone) options.timeZone = timeZone;
    return new Intl.DateTimeFormat("en-GB", options);
  };

  const formatters = {
    my: makeFormatter(root.dataset.myTz),
    your: makeFormatter(),
    utc: makeFormatter("UTC"),
  };

  const cells = {
    my: root.querySelector('[data-clock="my"]'),
    your: root.querySelector('[data-clock="your"]'),
    utc: root.querySelector('[data-clock="utc"]'),
  };

  const update = () => {
    const now = new Date();
    cells.my.textContent = formatters.my.format(now);
    cells.your.textContent = formatters.your.format(now);
    cells.utc.textContent = formatters.utc.format(now);
    setTimeout(update, 1000 - now.getMilliseconds());
  };

  update();
})();
