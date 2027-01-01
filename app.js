(() => {
  const apiUrl = window.SCHEDULE_EDITOR_CONFIG?.apiUrl?.replace(/\/$/, "");
  const loginPanel = document.querySelector("#login-panel");
  const editorPanel = document.querySelector("#editor-panel");
  const passwordInput = document.querySelector("#password");
  const scheduleList = document.querySelector("#schedule-list");
  const status = document.querySelector("#status");
  const saveButton = document.querySelector("#save");
  const logoutButton = document.querySelector("#logout");
  const addWorkerButton = document.querySelector("#add-worker");
  const addWorkerDialog = document.querySelector("#add-worker-dialog");
  const addWorkerForm = document.querySelector("#add-worker-form");
  const newWorkerSelect = document.querySelector("#new-worker");
  const newClientInput = document.querySelector("#new-client");
  const visualizationCollapse = document.querySelector("#visualization-collapse");
  const visualizationContent = document.querySelector("#visualization-content");
  const visualizationWorkerOptions = document.querySelector("#visualization-worker-options");
  const visualizationClientOptions = document.querySelector("#visualization-client-options");
  const workerTimeline = document.querySelector("#worker-timeline");
  const languageSelect = document.querySelector("#language");
  const scheduleTimezone = "America/New_York";
  let password = "";
  let config = null;
  let readOnly = false;
  let statusMessage = "";
  const translations = {
    "SCHEDULE MANAGER": "排班管理",
    "Timesheet schedule": "工时排班",
    "Review recurring shifts and update their call times.": "查看重复班次并修改通话时间。",
    "Language": "语言",
    "Lock": "锁定",
    "Unlock schedule editor": "解锁排班编辑器",
    "Enter the editor password to make changes, or the read-only password to view schedules.": "输入编辑密码以修改排班，或输入只读密码以查看排班。",
    "Password": "密码",
    "Continue": "继续",
    "Add worker": "添加员工",
    "Save schedule": "保存排班",
    "All schedule times use America/New_York.": "所有排班时间均使用 America/New_York 时区。",
    "Weekly schedule": "每周排班",
    "Weekly total:": "每周总计：",
    "Shift hours unavailable": "无法计算班次时长",
    "Expand": "展开",
    "Collapse": "收起",
    "Optional worker filter": "员工筛选（可选）",
    "Workers to display": "要显示的员工",
    "Filter clients": "客户筛选",
    "Clients to display": "要显示的客户",
    "Leave workers unchecked to include everyone. Choose clients independently to filter the chart.": "员工不勾选时显示所有员工。客户筛选独立生效。",
    "NEW WORKER": "新员工",
    "Close": "关闭",
    "Choose an XML-configured worker, enter their first client, and set both call payloads.": "选择已配置 XML 的员工，填写其首位客户，并设置开始和结束通话信息。",
    "Worker": "员工",
    "First client": "首位客户",
    "Clock in": "上班打卡",
    "Clock out": "下班打卡",
    "Environment": "环境",
    "Production": "生产环境",
    "Development": "开发环境",
    "Production selected: this configuration can place real calls when schedules are enabled.": "已选择生产环境：启用排班后，此配置可能拨打真实电话。",
    "Call label": "通话名称",
    "Destination phone number": "目标电话号码",
    "Twilio caller number": "Twilio 呼叫号码",
    "Cancel": "取消",
    "Scheduled calls for this client will be skipped on these dates.": "此客户的排班通话将在以下日期跳过。",
    "Add date": "添加日期",
    "Choose a valid date to skip.": "请选择有效的跳过日期。",
    "No skipped dates.": "没有跳过日期。",
    "Remove": "移除",
    "Call settings": "通话设置",
    "These settings apply to every shift for this worker and client.": "这些设置适用于此员工和客户的所有班次。",
    "XML template": "XML 模板",
    "Time": "时间",
    "Repeats on": "重复日期",
    "Client name": "客户名称",
    "Worker name": "员工名称",
    "Remove worker": "移除员工",
    "Remove client": "移除客户",
    "Remove shift": "移除班次",
    "Add schedule": "添加班次",
    "Disable client": "停用客户",
    "Enable client": "启用客户",
    "Disable shift": "停用班次",
    "Enable shift": "启用班次",
    "Enabled": "已启用",
    "Disabled": "已停用",
    "Client disabled": "客户已停用",
    "Disabled (not scheduled)": "已停用（不会排班）",
    "Sunday": "星期日",
    "Monday": "星期一",
    "Tuesday": "星期二",
    "Wednesday": "星期三",
    "Thursday": "星期四",
    "Friday": "星期五",
    "Saturday": "星期六",
    "Sun": "周日",
    "Mon": "周一",
    "Tue": "周二",
    "Wed": "周三",
    "Thu": "周四",
    "Fri": "周五",
    "Sat": "周六",
    "Add a worker to view its weekly schedule.": "添加员工以查看每周排班。",
    "No clients selected. Select a client to view its schedule.": "未选择客户。请选择客户以查看排班。",
    "Enter both phone numbers using E.164 format, such as +17185551234.": "请输入 E.164 格式的电话号码，例如 +17185551234。",
    "Read-only access": "只读访问",
    "Unsaved changes": "更改尚未保存",
    "At least one scheduled clock-in or clock-out must remain.": "必须至少保留一个已排班的上班或下班打卡。",
    "Worker, client, and shift configuration names are too long. Shorten one or more names.": "员工、客户或班次名称过长。请缩短其中一个或多个名称。",
    "Worker, client, and shift configuration names must generate unique schedules. Adjust the conflicting names.": "员工、客户和班次名称生成了重复排班。请修改冲突的名称。",
    "Client names must be 1–32 letters, numbers, spaces, underscores, or hyphens.": "客户名称须为 1–32 个字符，只能包含字母、数字、空格、下划线或连字符。",
    "Worker names must be 1–32 letters, numbers, spaces, underscores, or hyphens.": "员工名称须为 1–32 个字符，只能包含字母、数字、空格、下划线或连字符。",
    "That client already exists for this worker.": "此员工已存在该客户。",
    "Unsupported weekday expression:": "不支持的星期表达式：",
    "Shift name": "班次名称",
    "Start": "开始",
    "End": "结束",
    "Enter a call label of 1–128 characters.": "请输入 1–128 个字符的通话名称。",
    "Worker removed. Save to delete its EventBridge schedules.": "员工已移除。保存后将删除其 EventBridge 排班。",
    "That worker already has a schedule section.": "该员工已存在排班区域。",
    "That client name already exists for this worker.": "此员工已存在同名客户。",
    "Client removed. Save to delete its EventBridge schedules.": "客户已移除。保存后将删除其 EventBridge 排班。",
    "Shift removed. Save to delete its EventBridge schedules.": "班次已移除。保存后将删除其 EventBridge 排班。",
    "Added a Monday 09:00–17:00 schedule. Edit its days and times before saving.": "已添加星期一 09:00–17:00 的班次。请在保存前修改日期和时间。",
    "Select an available XML-configured worker.": "请选择可用且已配置 XML 的员工。",
    "Worker added with a Monday 09:00–17:00 shift. Review its settings, then save.": "已添加员工及星期一 09:00–17:00 的班次。请检查设置后保存。",
    "The API URL has not been configured yet.": "尚未配置 API 地址。",
    "Loading schedule…": "正在加载排班…",
    "Saving and updating call schedules…": "正在保存并更新通话排班…",
    "Saved. EventBridge schedules are up to date.": "已保存。EventBridge 排班已更新。",
    "The API must provide unassigned XML-configured workers before you can add one.": "添加员工前，API 必须提供尚未分配且已配置 XML 的员工。",
    "Schedule editor": "排班编辑器",
    "Worker and client filters work independently: leaving workers unchecked includes all workers, while selected clients are shown for every matching worker.": "员工和客户筛选独立生效：员工不勾选时显示所有员工，所选客户会显示其所有匹配员工的排班。",
    "Schedule name": "排班名称",
    "Incorrect password.": "密码错误。",
    "Schedule configuration has not been initialized.": "排班配置尚未初始化。",
    "Read-only access cannot save schedule changes.": "只读访问无法保存排班更改。",
    "Selected workers' weekly schedules, days across and time from midnight to midnight": "所选员工的每周排班，横向显示星期，纵向显示从午夜到午夜的时间。",
    "Missing clock-in phase.": "缺少上班打卡。",
    "Missing clock-out phase.": "缺少下班打卡。",
    "Unsupported weekday expression for clock-in or clock-out.": "上班或下班使用了不支持的星期表达式。",
  };
  let language = localStorage.getItem("schedule-editor-language") === "zh" ? "zh" : "en";
  languageSelect.value = language;

  const translate = (text) => {
    if (typeof text !== "string") return text;
    const english = Object.hasOwn(translations, text)
      ? text
      : Object.keys(translations).find((key) => translations[key] === text) || text;
    if (language !== "zh") return english;
    if (translations[english]) return translations[english];
    let match = english.match(/^Skip dates \((\d+)\)$/);
    if (match) return `跳过日期（${match[1]}）`;
    match = english.match(/^Loaded · all times (.+) · worker choices limited until the API is updated$/);
    if (match) return `已加载 · 所有时间均为 ${match[1]} · 更新 API 前员工选项有限`;
    match = english.match(/^(Read-only access|Loaded) · all times (.+)$/);
    if (match) return `${match[1] === "Loaded" ? "已加载" : "只读访问"} · 所有时间均为 ${match[2]}`;
    match = english.match(/^Choose an available XML-configured worker to add\.$/);
    if (match) return "请选择可添加的 XML 配置员工。";
    match = english.match(/^Remove (.+)\? Its clients and EventBridge schedules will be deleted when you save\.$/);
    if (match) return `移除 ${match[1]}？保存后将删除其客户和 EventBridge 排班。`;
    match = english.match(/^Remove (.+)\? Its shifts and EventBridge schedules will be deleted when you save\.$/);
    if (match) return `移除 ${match[1]}？保存后将删除其班次和 EventBridge 排班。`;
    match = english.match(/^Remove this shift\? Its EventBridge schedules will be deleted when you save\.$/);
    if (match) return "移除此班次？保存后将删除其 EventBridge 排班。";
    match = english.match(/^Skip date (.+) for (.+) \/ (.+)$/);
    if (match) return `移除 ${match[1]} 对 ${match[2]} / ${match[3]} 的跳过日期`;
    match = english.match(/^(.+) is already skipped for (.+) \/ (.+)\.$/);
    if (match) return `${match[1]} 已在 ${match[2]} / ${match[3]} 的跳过日期中。`;
    match = english.match(/^(.+) does not have a complete worker XML configuration\.$/);
    if (match) return `${match[1]} 尚未配置完整的员工 XML 文件。`;
    match = english.match(/^(.+) · (.+): unsupported weekday expression for a shift\.$/);
    if (match) return `${match[1]} · ${match[2]}：班次使用了不支持的星期表达式。`;
    match = english.match(/^(.+) · (.+): clock-in and clock-out days differ; displayed by clock-in day\.$/);
    if (match) return `${match[1]} · ${match[2]}：上班和下班日期不同；图表按上班日期显示。`;
    match = english.match(/^Clock-in days \((.+)\) differ from clock-out days \((.+)\)\.$/);
    if (match) return `上班日期（${match[1]}）与下班日期（${match[2]}）不一致。`;
    match = english.match(/^(.+) h\/session · (.+) h\/week$/);
    if (match) return `每班次 ${match[1]} 小时 · 每周 ${match[2]} 小时`;
    match = english.match(/^(.+) h\/week$/);
    if (match) return `每周 ${match[1]} 小时`;
    match = english.match(/^Weekly total: (.+) h$/);
    if (match) return `每周总计：${match[1]} 小时`;
    match = english.match(/^(\d+(?:\.\d+)?) h$/);
    if (match) return `${match[1]} 小时`;
    match = english.match(/^(.+) · (.+) · (.+): (.+)$/);
    if (match) return `${match[1]} · ${match[2]} · ${match[3]}：${translate(match[4])}`;
    match = english.match(/^Unsupported weekday expression: (.+)$/);
    if (match) return `不支持的星期表达式：${match[1]}`;
    match = english.match(/^Remove skipped date (.+) for (.+) \/ (.+)$/);
    if (match) return `移除 ${match[1]} 对 ${match[2]} / ${match[3]} 的跳过日期`;
    match = english.match(/^Date to skip for (.+) \/ (.+)$/);
    if (match) return `为 ${match[1]} / ${match[2]} 跳过的日期`;
    match = english.match(/^(.+) call label must be 1–128 characters\.$/);
    if (match) return `${match[1]} 通话名称须为 1–128 个字符。`;
    match = english.match(/^(.+) phone numbers must use E\.164 format, such as (\+\d+)\.$/);
    if (match) return `${match[1]}电话号码须使用 E.164 格式，例如 ${match[2]}。`;
    return english;
  };
  const translateAttributes = () => {
    document.querySelectorAll("[aria-label]").forEach((node) => {
      node.setAttribute("aria-label", translate(node.getAttribute("aria-label")));
    });
  };
  const translatePage = () => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const trimmed = node.nodeValue.trim();
      if (trimmed) node.nodeValue = node.nodeValue.replace(trimmed, translate(trimmed));
    }
    translateAttributes();
    document.title = translate("Timesheet schedule");
  };
  languageSelect.addEventListener("change", () => {
    language = languageSelect.value;
    localStorage.setItem("schedule-editor-language", language);
    translatePage();
    if (config) render();
    setStatus(statusMessage, status.className);
  });
  translatePage();
  let availableWorkers = [];
  const collapsedWorkers = new Set();
  const collapsedClients = new Set();
  const collapsedCallSettings = new Set();
  const collapsedSkipDates = new Set();
  const selectedVisualizationWorkers = new Set();
  const excludedVisualizationClients = new Set();
  let changed = false;

  visualizationCollapse.addEventListener("click", () => {
    const expanded = visualizationCollapse.getAttribute("aria-expanded") === "true";
    visualizationCollapse.setAttribute("aria-expanded", String(!expanded));
    visualizationCollapse.textContent = translate(expanded ? "Expand" : "Collapse");
    visualizationContent.hidden = expanded;
  });

  const weekdays = [
    ["1", "Sun"], ["2", "Mon"], ["3", "Tue"], ["4", "Wed"],
    ["5", "Thu"], ["6", "Fri"], ["7", "Sat"]
  ];
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = translate(text);
    return node;
  };
  const setStatus = (message, kind = "") => {
    statusMessage = message;
    status.textContent = translate(message);
    status.className = kind;
  };
  const applyReadOnlyMode = () => {
    saveButton.hidden = readOnly;
    addWorkerButton.hidden = readOnly;
    editorPanel.classList.toggle("read-only", readOnly);
    if (!readOnly) return;

    scheduleList.querySelectorAll("input, select").forEach((control) => {
      control.disabled = true;
    });
    scheduleList.querySelectorAll(".client-actions, .shift-actions").forEach((actions) => {
      actions.classList.add("hidden");
    });
    scheduleList.querySelectorAll("button").forEach((button) => {
      if (!button.matches(".worker-collapse, .collapse-toggle")) button.hidden = true;
    });
  };
  const markChanged = () => {
    changed = true;
    const issue = scheduleNameIssue();
    saveButton.disabled = Boolean(issue);
    setStatus(issue || "Unsaved changes", issue ? "error" : "");
  };
  const initializeCollapsedSections = (source) => {
    collapsedWorkers.clear();
    collapsedClients.clear();
    collapsedCallSettings.clear();
    collapsedSkipDates.clear();
    for (const [worker, workerConfig] of Object.entries(source || {})) {
      if (worker === "timezone" || worker === "skip_dates") continue;
      collapsedWorkers.add(worker);
      for (const [client, clientConfig] of Object.entries(workerConfig)) {
        if (client === "payload") continue;
        const key = `${worker}/${client}`;
        collapsedClients.add(key);
        collapsedCallSettings.add(key);
        collapsedSkipDates.add(key);
      }
    }
    visualizationCollapse.textContent = translate("Expand");
    visualizationCollapse.setAttribute("aria-expanded", "false");
    visualizationContent.hidden = true;
  };
  const isValidPersonName = (name) => /^[A-Za-z0-9][A-Za-z0-9 _-]{0,31}$/.test(name);
  const replaceKey = (object, oldKey, newKey) => {
    const updated = {};
    for (const [key, value] of Object.entries(object)) {
      updated[key === oldKey ? newKey : key] = value;
    }
    return updated;
  };
  const eventBridgeScheduleName = (worker, client, shift, phase) =>
    [worker, client, shift, phase]
      .map((part) => part.replace(/[^A-Za-z0-9_-]+/g, "_").replace(/^_+|_+$/g, ""))
      .join("_");
  const scheduleNameIssue = (source = config) => {
    const names = new Set();
    for (const [worker, workerConfig] of Object.entries(source || {})) {
      if (worker === "timezone" || worker === "skip_dates") continue;
      for (const [client, clientConfig] of Object.entries(workerConfig)) {
        for (const [shift, shiftConfig] of Object.entries(clientConfig)) {
          if (shift === "payload" || shift === "enabled") continue;
          for (const phase of ["Start", "End"]) {
            if (!shiftConfig[phase]) continue;
            const name = eventBridgeScheduleName(worker, client, shift, phase);
            if (name.length > 64) {
              return "Worker, client, and shift configuration names are too long. Shorten one or more names.";
            }
            if (names.has(name)) {
              return "Worker, client, and shift configuration names must generate unique schedules. Adjust the conflicting names.";
            }
            names.add(name);
          }
        }
      }
    }
    return "";
  };

  async function request(method, body) {
    const response = await fetch(`${apiUrl}/config`, {
      method,
      headers: {
        authorization: `Bearer ${password}`,
        ...(body ? { "content-type": "application/json" } : {})
      },
      ...(body ? { body: JSON.stringify(body) } : {})
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `Request failed (${response.status}).`);
    return result;
  }

  function parseWeekdays(expression) {
    const selected = new Set();
    for (const part of String(expression).split(",")) {
      const range = part.match(/^(\d)-(\d)$/);
      if (range) {
        for (let day = Number(range[1]); day <= Number(range[2]); day += 1) selected.add(String(day));
      } else if (/^[1-7]$/.test(part)) {
        selected.add(part);
      } else if (part === "*") {
        weekdays.forEach(([day]) => selected.add(day));
      } else {
        return null;
      }
    }
    return selected;
  }

  function getShiftDuration(shift) {
    const start = shift.Start?.cron_local;
    const end = shift.End?.cron_local;
    if (!start || !end) return null;
    const startDays = parseWeekdays(start.week_day);
    const endDays = parseWeekdays(end.week_day);
    const startHour = Number(start.hour);
    const startMinute = Number(start.minute);
    const endHour = Number(end.hour);
    const endMinute = Number(end.minute);
    if (
      !startDays || !endDays ||
      ![startHour, startMinute, endHour, endMinute].every(Number.isInteger) ||
      startHour < 0 || startHour > 23 || endHour < 0 || endHour > 23 ||
      startMinute < 0 || startMinute > 59 || endMinute < 0 || endMinute > 59
    ) return null;
    const startTotal = startHour * 60 + startMinute;
    const endTotal = endHour * 60 + endMinute;
    const minutes = endTotal <= startTotal
      ? endTotal + 1440 - startTotal
      : endTotal - startTotal;
    return { minutes, weeklyMinutes: minutes * startDays.size };
  }

  function formatHours(minutes) {
    const hours = Math.round(minutes / 30) / 2;
    return Number.isInteger(hours) ? String(hours) : hours.toFixed(1);
  }

  function getClientWeeklyMinutes(clientConfig) {
    if (clientConfig.enabled === false) return 0;
    return Object.entries(clientConfig).reduce((total, [shiftName, shift]) => {
      if (shiftName === "payload" || shiftName === "enabled" || shift.enabled === false) return total;
      return total + (getShiftDuration(shift)?.weeklyMinutes || 0);
    }, 0);
  }

  function getWorkerWeeklyMinutes(workerConfig) {
    return Object.entries(workerConfig).reduce((total, [client, clientConfig]) => {
      if (client === "payload" || client === "enabled") return total;
      return total + getClientWeeklyMinutes(clientConfig);
    }, 0);
  }

  function getShiftWarnings(shift) {
    const warnings = [];
    if (!shift.Start) warnings.push("Missing clock-in phase.");
    if (!shift.End) warnings.push("Missing clock-out phase.");
    if (!shift.Start || !shift.End) return warnings;

    const startDays = parseWeekdays(shift.Start.cron_local?.week_day);
    const endDays = parseWeekdays(shift.End.cron_local?.week_day);
    if (!startDays || !endDays) {
      warnings.push("Unsupported weekday expression for clock-in or clock-out.");
      return warnings;
    }
    const orderedDays = (days) => [...days]
      .sort((left, right) => Number(left) - Number(right))
      .map((day) => weekdays[Number(day) - 1][1])
      .join(", ");
    const startSummary = orderedDays(startDays);
    const endSummary = orderedDays(endDays);
    if (startSummary !== endSummary) {
      warnings.push(`Clock-in days (${startSummary}) differ from clock-out days (${endSummary}).`);
    }
    return warnings;
  }

  function formatTime(cron) {
    return `${String(cron.hour).padStart(2, "0")}:${String(cron.minute).padStart(2, "0")}`;
  }

  function renderPhase(phase, phaseConfig, refreshTimeline) {
    const cron = phaseConfig.cron_local;
    const card = element("div", "phase-card");
    const title = element("h4", "", phase === "Start" ? "Clock in" : "Clock out");
    card.append(title);

    const timeLabel = element("label", "field-label", "Time");
    const time = element("input", "time-input");
    time.type = "time";
    time.required = true;
    time.value = formatTime(cron);
    timeLabel.append(time);
    card.append(timeLabel);

    const daysLabel = element("span", "field-label", "Repeats on");
    const days = element("div", "weekday-list");
    const selected = parseWeekdays(cron.week_day);
    if (selected === null) {
      card.append(element("p", "warning", `Unsupported weekday expression: ${cron.week_day}`));
    }
    const checks = new Map();
    for (const [value, label] of weekdays) {
      const wrapper = element("label", "weekday");
      const checkbox = element("input");
      checkbox.type = "checkbox";
      checkbox.checked = selected ? selected.has(value) : false;
      checkbox.disabled = selected === null;
      wrapper.append(checkbox, document.createTextNode(translate(label)));
      days.append(wrapper);
      checks.set(value, checkbox);
    }
    card.append(daysLabel, days);

    const update = () => {
      const [hour, minute] = time.value.split(":");
      if (hour !== undefined && minute !== undefined) {
        cron.hour = String(Number(hour));
        cron.minute = String(Number(minute));
      }
      const chosen = weekdays.map(([value]) => value).filter((value) => checks.get(value).checked);
      cron.week_day = chosen.join(",");
      markChanged();
      refreshTimeline?.();
    };
    time.addEventListener("change", update);
    days.addEventListener("change", update);
    return card;
  }

  function render() {
    scheduleList.replaceChildren();
    config.timezone = scheduleTimezone;
    for (const [employee, employeeConfig] of Object.entries(config)) {
      if (employee === "timezone" || employee === "skip_dates") continue;
      const employeeSection = element("section", "employee-section");
      const sectionHeading = element("div", "employee-section-heading");
      sectionHeading.append(element("h3", "worker-section-title", employee));
      const workerWeeklyHours = element("span", "worker-weekly-hours");
      const updateWorkerWeeklyHours = () => {
        workerWeeklyHours.textContent = translate(`Weekly total: ${formatHours(getWorkerWeeklyMinutes(employeeConfig))} h`);
      };
      updateWorkerWeeklyHours();
      const workerSectionControls = element("div", "worker-section-controls");
      const removeWorkerButton = element("button", "button button-danger", "Remove worker");
      removeWorkerButton.type = "button";
      removeWorkerButton.classList.toggle("hidden", collapsedWorkers.has(employee));
      const collapseButton = element(
        "button",
        "button button-quiet worker-collapse",
        collapsedWorkers.has(employee) ? "Expand" : "Collapse"
      );
      collapseButton.type = "button";
      collapseButton.setAttribute("aria-expanded", String(!collapsedWorkers.has(employee)));
      const workerContent = element("div", "worker-content");
      workerContent.classList.toggle("hidden", collapsedWorkers.has(employee));
      collapseButton.addEventListener("click", () => {
        if (collapsedWorkers.has(employee)) collapsedWorkers.delete(employee);
        else collapsedWorkers.add(employee);
        const collapsed = collapsedWorkers.has(employee);
        workerContent.classList.toggle("hidden", collapsed);
        removeWorkerButton.classList.toggle("hidden", collapsed);
        collapseButton.textContent = translate(collapsed ? "Expand" : "Collapse");
        collapseButton.setAttribute("aria-expanded", String(!collapsed));
      });
      workerSectionControls.append(collapseButton);
      sectionHeading.append(workerSectionControls);
      employeeSection.append(sectionHeading);
      const employeeHeading = element("div", "employee-heading");
      const workerNameLabel = element("label", "entity-name-label employee-title", "Worker name");
      const workerSelect = element("select", "entity-name-input entity-select");
      for (const worker of availableWorkers) {
        const option = element("option", "", worker);
        option.value = worker;
        option.selected = worker === employee;
        workerSelect.append(option);
      }
      if (!availableWorkers.includes(employee)) {
        const unavailable = element("option", "", `${employee} (XML config unavailable)`);
        unavailable.value = employee;
        unavailable.selected = true;
        workerSelect.append(unavailable);
      }
      workerNameLabel.append(workerSelect);
      removeWorkerButton.addEventListener("click", () => {
        if (scheduledPhaseCount(config) - scheduledPhaseCountInWorker(employeeConfig) < 1) {
          setStatus("At least one scheduled clock-in or clock-out must remain.", "error");
          return;
        }
        if (!window.confirm(`Remove ${employee}? Its clients and EventBridge schedules will be deleted when you save.`)) {
          return;
        }
        delete config[employee];
        if (config.skip_dates) delete config.skip_dates[employee];
        markChanged();
        render();
        setStatus("Worker removed. Save to delete its EventBridge schedules.", "success");
      });
      workerSectionControls.append(removeWorkerButton);
      workerSelect.addEventListener("change", () => {
        const nextWorker = workerSelect.value;
        if (nextWorker === employee) return;
        if (Object.hasOwn(config, nextWorker)) {
          setStatus("That worker already has a schedule section.", "error");
          render();
          return;
        }
        config = replaceKey(config, employee, nextWorker);
        for (const clientConfig of Object.values(config[nextWorker])) {
          const payloads = clientConfig.payload;
          if (!payloads) continue;
          for (const phase of ["Start", "End"]) {
            if (payloads[phase]) {
              payloads[phase].twilmlFile =
                `${nextWorker}/${phase.toLowerCase()}_shift_command.xml`;
            }
          }
        }
        if (config.skip_dates && Object.hasOwn(config.skip_dates, employee)) {
          config.skip_dates = replaceKey(config.skip_dates, employee, nextWorker);
        }
        markChanged();
        render();
      });
      employeeHeading.append(workerNameLabel);
      workerContent.append(employeeHeading);
      const workerHoursSummary = element("div", "worker-hours-summary");
      workerHoursSummary.append(workerWeeklyHours);
      workerContent.append(workerHoursSummary);
      for (const [client, clientConfig] of Object.entries(employeeConfig)) {
        const clientStateKey = `${employee}/${client}`;
        const clientSection = element("div", "client-section");
        const clientEnabled = clientConfig.enabled !== false;
        clientSection.classList.toggle("is-disabled", !clientEnabled);
        const clientHeading = element("div", "client-heading");
        const clientLabel = element("label", "entity-name-label client-title", "Client name");
        const clientInput = element("input", "entity-name-input");
        clientInput.value = client;
        clientInput.maxLength = 32;
        clientInput.pattern = "[A-Za-z0-9][A-Za-z0-9 _-]{0,31}";
        clientLabel.append(clientInput);
        clientInput.addEventListener("change", () => {
          const nextName = clientInput.value.trim();
          if (!isValidPersonName(nextName) || nextName === "payload") {
            clientInput.value = client;
            setStatus("Client names must be 1–32 letters, numbers, spaces, underscores, or hyphens.", "error");
            return;
          }
          if (nextName !== client && Object.hasOwn(employeeConfig, nextName)) {
            clientInput.value = client;
            setStatus("That client name already exists for this worker.", "error");
            return;
          }
          if (nextName !== client) {
            config[employee] = replaceKey(employeeConfig, client, nextName);
            if (
              excludedVisualizationClients.has(client) &&
              !Object.entries(config).some(([worker, workerConfig]) =>
                worker !== "timezone" &&
                worker !== "skip_dates" &&
                worker !== employee &&
                Object.hasOwn(workerConfig, client)
              )
            ) {
              excludedVisualizationClients.delete(client);
              excludedVisualizationClients.add(nextName);
            }
            const employeeSkipDates = config.skip_dates?.[employee];
            if (
              employeeSkipDates &&
              !Array.isArray(employeeSkipDates) &&
              Object.hasOwn(employeeSkipDates, client)
            ) {
              config.skip_dates[employee] = replaceKey(employeeSkipDates, client, nextName);
            }
            markChanged();
            render();
          }
        });
        clientHeading.append(clientLabel);
        const clientHeadingActions = element("div", "client-heading-actions");
        const clientActions = element("div", "client-actions");
        clientActions.classList.toggle("hidden", collapsedClients.has(clientStateKey));
        const clientCollapseButton = element(
          "button",
          "button button-quiet collapse-toggle",
          collapsedClients.has(clientStateKey) ? "Expand" : "Collapse"
        );
        clientCollapseButton.type = "button";
        clientCollapseButton.setAttribute("aria-expanded", String(!collapsedClients.has(clientStateKey)));
        const clientContent = element("div", "client-content");
        clientContent.classList.toggle("hidden", collapsedClients.has(clientStateKey));
        clientCollapseButton.addEventListener("click", () => {
          if (collapsedClients.has(clientStateKey)) collapsedClients.delete(clientStateKey);
          else collapsedClients.add(clientStateKey);
          const collapsed = collapsedClients.has(clientStateKey);
          clientContent.classList.toggle("hidden", collapsed);
          clientActions.classList.toggle("hidden", collapsed);
          clientCollapseButton.textContent = translate(collapsed ? "Expand" : "Collapse");
          clientCollapseButton.setAttribute("aria-expanded", String(!collapsed));
        });
        const addButton = element("button", "button button-quiet add-schedule", "Add schedule");
        addButton.type = "button";
        addButton.addEventListener("click", () => addSchedule(employee, client, clientConfig));
        const clientEnabledButton = element(
          "button",
          `button entity-enabled-toggle ${clientEnabled ? "button-danger" : "button-quiet"}`,
          clientEnabled ? "Disable client" : "Enable client"
        );
        clientEnabledButton.type = "button";
        clientEnabledButton.setAttribute("aria-pressed", String(clientEnabled));
        clientEnabledButton.addEventListener("click", () => {
          clientConfig.enabled = !clientEnabled;
          markChanged();
          render();
        });
        const clientStatus = element(
          "span",
          `entity-status${clientEnabled ? "" : " is-disabled"}`,
          clientEnabled ? "Enabled" : "Disabled"
        );
        const removeClientButton = element("button", "button button-danger", "Remove client");
        removeClientButton.type = "button";
        removeClientButton.addEventListener("click", () => {
          if (scheduledPhaseCount(config) - scheduledPhaseCountInClient(clientConfig) < 1) {
            setStatus("At least one scheduled clock-in or clock-out must remain.", "error");
            return;
          }
          if (!window.confirm(`Remove ${client}? Its shifts and EventBridge schedules will be deleted when you save.`)) {
            return;
          }
          delete employeeConfig[client];
          const workerSkipDates = config.skip_dates?.[employee];
          if (workerSkipDates && !Array.isArray(workerSkipDates)) {
            delete workerSkipDates[client];
            if (Object.keys(workerSkipDates).length === 0) delete config.skip_dates[employee];
          }
          markChanged();
          render();
          setStatus("Client removed. Save to delete its EventBridge schedules.", "success");
        });
        clientActions.append(addButton, clientEnabledButton, removeClientButton);
        clientHeadingActions.append(clientCollapseButton, clientActions);
        clientHeading.append(clientHeadingActions);
        clientSection.append(clientHeading);
        const clientStatusRow = element("div", "entity-status-row");
        clientStatusRow.append(clientStatus);
        clientSection.append(clientStatusRow);
        clientContent.append(renderSkipDates(employee, client, clientStateKey));
        clientContent.append(renderCallSettings(employee, clientConfig, clientStateKey));
        for (const [shiftName, shift] of Object.entries(clientConfig)) {
          if (shiftName === "payload" || shiftName === "enabled") continue;
          const shiftCard = element("article", "panel shift-card");
          const shiftEnabled = shift.enabled !== false;
          const effectiveEnabled = clientEnabled && shiftEnabled;
          shiftCard.classList.toggle("is-disabled", !effectiveEnabled);
          const shiftActions = element("div", "shift-actions");
          const shiftStatus = element(
            "span",
            `entity-status${effectiveEnabled ? "" : " is-disabled"}`,
            effectiveEnabled ? "Enabled" : clientEnabled ? "Disabled" : "Client disabled"
          );
          const shiftEnabledButton = element(
            "button",
            `button entity-enabled-toggle ${shiftEnabled ? "button-danger" : "button-quiet"}`,
            shiftEnabled ? "Disable shift" : "Enable shift"
          );
          shiftEnabledButton.type = "button";
          shiftEnabledButton.setAttribute("aria-pressed", String(shiftEnabled));
          shiftEnabledButton.addEventListener("click", () => {
            shift.enabled = !shiftEnabled;
            markChanged();
            render();
          });
          const removeButton = element("button", "button button-danger", "Remove shift");
          removeButton.type = "button";
          removeButton.addEventListener("click", () => {
            const remainingCount = scheduledPhaseCount(config) - ["Start", "End"].filter(
              (phase) => Boolean(shift[phase])
            ).length;
            if (remainingCount < 1) {
              setStatus("At least one scheduled clock-in or clock-out must remain.", "error");
              return;
            }
            if (!window.confirm("Remove this shift? Its EventBridge schedules will be deleted when you save.")) {
              return;
            }
            delete clientConfig[shiftName];
            markChanged();
            render();
            setStatus("Shift removed. Save to delete its EventBridge schedules.", "success");
          });
          shiftActions.append(shiftEnabledButton, removeButton);
          shiftCard.append(shiftActions);
          const shiftStatusRow = element("div", "entity-status-row");
          const shiftHours = element("span", "shift-hours");
          const updateShiftHours = () => {
            const duration = getShiftDuration(shift);
            shiftHours.textContent = duration
              ? translate(`${formatHours(duration.minutes)} h/session · ${formatHours(effectiveEnabled ? duration.weeklyMinutes : 0)} h/week`)
              : translate("Shift hours unavailable");
          };
          updateShiftHours();
          shiftStatusRow.append(shiftStatus);
          shiftStatusRow.append(shiftHours);
          shiftCard.append(shiftStatusRow);
          const warnings = getShiftWarnings(shift);
          if (warnings.length) {
            const warningList = element("ul", "schedule-warning-list");
            warnings.forEach((warning) => warningList.append(element("li", "schedule-warning", warning)));
            shiftCard.append(warningList);
          }
          const phases = element("div", "phase-grid");
          for (const phase of ["Start", "End"]) {
            if (shift[phase]) {
              phases.append(renderPhase(phase, shift[phase], () => {
                updateShiftHours();
                updateWorkerWeeklyHours();
                refreshWorkerTimeline();
              }));
            }
          }
          shiftCard.append(phases);
          clientContent.append(shiftCard);
        }
        clientSection.append(clientContent);
        workerContent.append(clientSection);
      }
      employeeSection.append(workerContent);
      scheduleList.append(employeeSection);
    }
    updateVisualizationWorkers();
    updateAddWorkerOptions();
    applyReadOnlyMode();
    translateAttributes();
  }

  function renderSkipDates(worker, client, clientStateKey) {
    const section = element("section", "skip-dates");
    const heading = element("div", "skip-dates-heading");
    const skippedDates = getClientSkipDates(worker, client);
    heading.append(element("h3", "", `Skip dates (${skippedDates.length})`));
    const toggleButton = element(
      "button",
      "button button-quiet collapse-toggle",
      collapsedSkipDates.has(clientStateKey) ? "Expand" : "Collapse"
    );
    toggleButton.type = "button";
    toggleButton.setAttribute("aria-expanded", String(!collapsedSkipDates.has(clientStateKey)));
    const content = element("div", "skip-dates-content");
    content.classList.toggle("hidden", collapsedSkipDates.has(clientStateKey));
    toggleButton.addEventListener("click", () => {
      if (collapsedSkipDates.has(clientStateKey)) collapsedSkipDates.delete(clientStateKey);
      else collapsedSkipDates.add(clientStateKey);
      const collapsed = collapsedSkipDates.has(clientStateKey);
      content.classList.toggle("hidden", collapsed);
      toggleButton.textContent = translate(collapsed ? "Expand" : "Collapse");
      toggleButton.setAttribute("aria-expanded", String(!collapsed));
    });
    heading.append(toggleButton);
    section.append(heading);
    content.append(element("p", "skip-dates-help", "Scheduled calls for this client will be skipped on these dates."));

    const dateForm = element("form", "skip-date-form");
    const dateInput = element("input", "call-input");
    dateInput.type = "date";
    dateInput.required = true;
    dateInput.setAttribute("aria-label", `Date to skip for ${worker} / ${client}`);
    const addButton = element("button", "button button-quiet", "Add date");
    addButton.type = "submit";
    dateForm.append(dateInput, addButton);
    dateForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const skippedDate = dateInput.value;
      const parsedDate = new Date(`${skippedDate}T00:00:00Z`);
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(skippedDate) ||
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== skippedDate
      ) {
        setStatus("Choose a valid date to skip.", "error");
        return;
      }

      const workerSkips = getClientSkipDateMap(worker);
      const clientSkips = workerSkips[client] || [];
      if (clientSkips.includes(skippedDate)) {
        setStatus(`${skippedDate} is already skipped for ${worker} / ${client}.`, "error");
        return;
      }
      workerSkips[client] = [...clientSkips, skippedDate].sort();
      markChanged();
      render();
    });
    content.append(dateForm);

    if (skippedDates.length === 0) {
      content.append(element("p", "skip-dates-empty", "No skipped dates."));
      section.append(content);
      return section;
    }

    const dateList = element("ul", "skip-date-list");
    for (const skippedDate of [...skippedDates].sort()) {
      const item = element("li");
      item.append(element("span", "", skippedDate));
      const removeButton = element("button", "button button-quiet skip-date-remove", "Remove");
      removeButton.type = "button";
      removeButton.setAttribute("aria-label", `Remove skipped date ${skippedDate} for ${worker} / ${client}`);
      removeButton.addEventListener("click", () => {
        const workerSkips = getClientSkipDateMap(worker);
        workerSkips[client] = workerSkips[client].filter((date) => date !== skippedDate);
        if (workerSkips[client].length === 0) delete workerSkips[client];
        if (Object.keys(workerSkips).length === 0) delete config.skip_dates[worker];
        markChanged();
        render();
      });
      item.append(removeButton);
      dateList.append(item);
    }
    content.append(dateList);
    section.append(content);
    return section;
  }

  function getClientSkipDates(worker, client) {
    const workerSkips = config.skip_dates?.[worker];
    if (Array.isArray(workerSkips)) return workerSkips;
    return workerSkips?.[client] || [];
  }

  function getClientSkipDateMap(worker) {
    config.skip_dates ||= {};
    const workerSkips = config.skip_dates[worker];
    if (Array.isArray(workerSkips)) {
      const clientDates = {};
      for (const client of Object.keys(config[worker] || {})) {
        if (client !== "payload") clientDates[client] = [...workerSkips];
      }
      config.skip_dates[worker] = clientDates;
      return clientDates;
    }
    if (!workerSkips) config.skip_dates[worker] = {};
    return config.skip_dates[worker];
  }

  function updateVisualizationWorkers() {
    const workers = Object.keys(config || {}).filter(
      (key) => key !== "timezone" && key !== "skip_dates"
    );
    const allClients = new Set(
      workers.flatMap((worker) => Object.keys(config[worker]).filter((client) => client !== "payload"))
    );
    for (const client of excludedVisualizationClients) {
      if (!allClients.has(client)) excludedVisualizationClients.delete(client);
    }
    for (const worker of selectedVisualizationWorkers) {
      if (!workers.includes(worker)) selectedVisualizationWorkers.delete(worker);
    }
    visualizationWorkerOptions.replaceChildren();
    for (const worker of workers) {
      const label = element("label", "visualization-worker-option");
      const checkbox = element("input");
      checkbox.type = "checkbox";
      checkbox.value = worker;
      checkbox.checked = selectedVisualizationWorkers.has(worker);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) selectedVisualizationWorkers.add(worker);
        else selectedVisualizationWorkers.delete(worker);
        updateVisualizationClients();
        refreshWorkerTimeline();
      });
      label.append(checkbox, document.createTextNode(worker));
      visualizationWorkerOptions.append(label);
    }
    visualizationWorkerOptions.setAttribute("aria-disabled", String(workers.length === 0));
    updateVisualizationClients();
    refreshWorkerTimeline();
  }

  function updateVisualizationClients() {
    const workers = Object.keys(config || {}).filter(
      (key) => key !== "timezone" && key !== "skip_dates"
    );
    const clients = [...new Set(
      workers.flatMap((worker) =>
        Object.keys(config[worker]).filter((client) => client !== "payload")
      )
    )].sort((a, b) => a.localeCompare(b));
    visualizationClientOptions.replaceChildren();
    for (const client of clients) {
      const label = element("label", "visualization-worker-option");
      const checkbox = element("input");
      checkbox.type = "checkbox";
      checkbox.value = client;
      checkbox.checked = !excludedVisualizationClients.has(client);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) excludedVisualizationClients.delete(client);
        else excludedVisualizationClients.add(client);
        refreshWorkerTimeline();
      });
      label.append(checkbox, document.createTextNode(client));
      visualizationClientOptions.append(label);
    }
    visualizationClientOptions.setAttribute("aria-disabled", String(clients.length === 0));
  }

  function refreshWorkerTimeline() {
    workerTimeline.replaceChildren();
    const configuredWorkers = Object.keys(config || {}).filter(
      (key) => key !== "timezone" && key !== "skip_dates"
    );
    const workers = (selectedVisualizationWorkers.size > 0
      ? [...selectedVisualizationWorkers]
      : configuredWorkers
    ).filter((worker) => config?.[worker]);
    if (workers.length === 0) {
      workerTimeline.append(element("p", "timeline-empty", "Add a worker to view its weekly schedule."));
      return;
    }
    const workerConfigs = workers.map((worker) => {
      const filteredConfig = Object.fromEntries(
        Object.entries(config[worker]).filter(([client]) =>
          client === "payload" || excludedVisualizationClients.size === 0 ||
          !excludedVisualizationClients.has(client)
        )
      );
      return [worker, filteredConfig];
    });
    const visibleClientCount = workerConfigs.reduce(
      (count, [, workerConfig]) =>
        count + Object.keys(workerConfig).filter(
          (client) => client !== "payload" && client !== "enabled"
        ).length,
      0
    );
    if (visibleClientCount === 0) {
      workerTimeline.append(element("p", "timeline-empty", "No clients selected. Select a client to view its schedule."));
      return;
    }
    workerTimeline.append(renderWorkerTimeline(workerConfigs).panel);
  }

  function updateAddWorkerOptions() {
    const configuredWorkers = new Set(
      Object.keys(config || {}).filter((key) => key !== "timezone" && key !== "skip_dates")
    );
    const options = availableWorkers.filter((worker) => !configuredWorkers.has(worker));
    newWorkerSelect.replaceChildren();
    for (const worker of options) {
      const option = element("option", "", worker);
      option.value = worker;
      newWorkerSelect.append(option);
    }
    addWorkerButton.disabled = options.length === 0;
    addWorkerButton.title = options.length === 0
      ? "No unassigned XML-configured workers are available."
      : "";
    updateNewWorkerTemplates();
  }

  function updateNewWorkerTemplates() {
    const worker = newWorkerSelect.value;
    document.querySelector("#new-start-template").textContent =
      worker ? `XML template: ${worker}/start_shift_command.xml` : "";
    document.querySelector("#new-end-template").textContent =
      worker ? `XML template: ${worker}/end_shift_command.xml` : "";
  }

  function addWorkerFromForm(event) {
    event.preventDefault();
    const worker = newWorkerSelect.value;
    const client = newClientInput.value.trim();
    if (!worker || !availableWorkers.includes(worker) || Object.hasOwn(config, worker)) {
      setStatus("Select an available XML-configured worker.", "error");
      return;
    }
    if (!isValidPersonName(client) || client === "payload") {
      setStatus("Client names must be 1–32 letters, numbers, spaces, underscores, or hyphens.", "error");
      return;
    }
    const readPayload = (phase) => {
      const id = phase.toLowerCase();
      const payload = {
        env: document.querySelector(`#new-${id}-env`).value,
        name: document.querySelector(`#new-${id}-name`).value.trim(),
        twilmlFile: `${worker}/${id}_shift_command.xml`,
        toNumber: document.querySelector(`#new-${id}-to`).value.trim(),
        fromNumber: document.querySelector(`#new-${id}-from`).value.trim()
      };
      return payload;
    };
    const payload = { Start: readPayload("Start"), End: readPayload("End") };
    for (const [phase, phasePayload] of Object.entries(payload)) {
      if (!phasePayload.name || phasePayload.name.length > 128) {
        setStatus(`${phase} call label must be 1–128 characters.`, "error");
        return;
      }
      if (!/^\+[1-9][0-9]{7,14}$/.test(phasePayload.toNumber) ||
          !/^\+[1-9][0-9]{7,14}$/.test(phasePayload.fromNumber)) {
        setStatus(`${phase} phone numbers must use E.164 format, such as +17185551234.`, "error");
        return;
      }
    }
    const shiftName = "SHIFT_1";
    const makePhase = (phase, hour) => ({
      description: `${worker} ${client} ${shiftName} ${phase.toLowerCase()}`,
      cron_local: {
        minute: "0",
        hour: String(hour),
        day: "?",
        month: "*",
        week_day: "2",
        year: "*"
      }
    });
    const newWorkerConfig = {
      [client]: {
        enabled: true,
        payload,
        [shiftName]: {
          enabled: true,
          Start: makePhase("Start", 9),
          End: makePhase("End", 17)
        }
      }
    };
    const nextConfig = { ...config, [worker]: newWorkerConfig };
    const nameIssue = scheduleNameIssue(nextConfig);
    if (nameIssue) {
      setStatus(nameIssue, "error");
      return;
    }
    config = nextConfig;
    markChanged();
    render();
    addWorkerDialog.close();
    addWorkerForm.reset();
    for (const phase of ["start", "end"]) {
      document.querySelector(`[data-warning-for="new-${phase}-env"]`).hidden = false;
    }
    setStatus("Worker added with a Monday 09:00–17:00 shift. Review its settings, then save.");
  }

  function renderCallSettings(worker, clientConfig, clientStateKey) {
    const section = element("section", "call-settings");
    const heading = element("div", "call-settings-heading");
    heading.append(element("h3", "", "Call settings"));
    const toggleButton = element(
      "button",
      "button button-quiet collapse-toggle",
      collapsedCallSettings.has(clientStateKey) ? "Expand" : "Collapse"
    );
    toggleButton.type = "button";
    toggleButton.setAttribute("aria-expanded", String(!collapsedCallSettings.has(clientStateKey)));
    const content = element("div", "call-settings-content");
    content.classList.toggle("hidden", collapsedCallSettings.has(clientStateKey));
    toggleButton.addEventListener("click", () => {
      if (collapsedCallSettings.has(clientStateKey)) collapsedCallSettings.delete(clientStateKey);
      else collapsedCallSettings.add(clientStateKey);
      const collapsed = collapsedCallSettings.has(clientStateKey);
      content.classList.toggle("hidden", collapsed);
      toggleButton.textContent = translate(collapsed ? "Expand" : "Collapse");
      toggleButton.setAttribute("aria-expanded", String(!collapsed));
    });
    heading.append(toggleButton);
    section.append(heading);
    content.append(element("p", "call-settings-help", "These settings apply to every shift for this worker and client."));
    const grid = element("div", "call-settings-grid");
    for (const phase of ["Start", "End"]) {
      const payload = clientConfig.payload[phase];
      const phaseCard = element("div", "call-phase-card");
      phaseCard.append(element("h4", "", phase === "Start" ? "Clock in" : "Clock out"));

      const environmentLabel = element("label", "call-field", "Environment");
      const environmentSelect = element("select", "call-input");
      for (const value of ["dev", "prod"]) {
        const option = element("option", "", value === "prod" ? "Production" : "Development");
        option.value = value;
        option.selected = payload.env === value;
        environmentSelect.append(option);
      }
      environmentLabel.append(environmentSelect);

      const nameLabel = element("label", "call-field", "Call label");
      const nameInput = element("input", "call-input");
      nameInput.type = "text";
      nameInput.value = payload.name || "";
      nameInput.maxLength = 128;
      nameInput.required = true;
      nameLabel.append(nameInput);

      const toNumberLabel = element("label", "call-field", "Destination phone number");
      const toNumberInput = element("input", "call-input");
      toNumberInput.type = "tel";
      toNumberInput.value = payload.toNumber || "";
      toNumberInput.placeholder = "+17185551234";
      toNumberInput.pattern = "\\+[1-9][0-9]{7,14}";
      toNumberInput.required = true;
      toNumberLabel.append(toNumberInput);

      const fromNumberLabel = element("label", "call-field", "Twilio caller number");
      const fromNumberInput = element("input", "call-input");
      fromNumberInput.type = "tel";
      fromNumberInput.value = payload.fromNumber || "";
      fromNumberInput.placeholder = "+17185551234";
      fromNumberInput.pattern = "\\+[1-9][0-9]{7,14}";
      fromNumberInput.required = true;
      fromNumberLabel.append(fromNumberInput);

      const templateLabel = element("label", "call-field", "XML template");
      const templateInput = element("input", "call-input call-template");
      templateInput.type = "text";
      templateInput.value = `${worker}/${phase.toLowerCase()}_shift_command.xml`;
      templateInput.readOnly = true;
      templateInput.setAttribute("aria-label", `${phase} XML template (read-only)`);
      templateLabel.append(templateInput);

      const productionWarning = element(
        "p",
        "warning production-warning",
        "Production selected: this configuration can place real calls when its schedules are enabled."
      );
      productionWarning.hidden = payload.env !== "prod";

      const update = () => {
        payload.env = environmentSelect.value;
        payload.name = nameInput.value.trim();
        payload.toNumber = toNumberInput.value.trim();
        payload.fromNumber = fromNumberInput.value.trim();
        payload.twilmlFile = templateInput.value;
        productionWarning.hidden = payload.env !== "prod";
        markChanged();
      };
      environmentSelect.addEventListener("change", update);
      nameInput.addEventListener("change", update);
      toNumberInput.addEventListener("change", update);
      fromNumberInput.addEventListener("change", update);

      phaseCard.append(
        environmentLabel,
        productionWarning,
        nameLabel,
        toNumberLabel,
        fromNumberLabel,
        templateLabel
      );
      grid.append(phaseCard);
    }
    content.append(grid);
    section.append(content);
    return section;
  }

  function renderWorkerTimeline(workerConfigs) {
    const panel = element("section", "timeline-panel");
    panel.append(element("h4", "", "Weekly schedule"));
    const legend = element("div", "timeline-legend");
    const scheduleGroups = workerConfigs.flatMap(([worker, workerConfig]) =>
      Object.entries(workerConfig)
        .filter(([client]) => client !== "payload" && client !== "enabled")
        .map(([client, clientConfig]) => ({ worker, client, clientConfig, key: `${worker}/${client}` }))
    );
    const colors = new Map(
      scheduleGroups.map(({ key }, index) => [
        key,
        `hsl(${Math.round((index * 137.508) % 360)} 58% 42%)`
      ])
    );
    for (const { worker, client, key, clientConfig } of scheduleGroups) {
      const item = element("span", "timeline-legend-item");
      const swatch = element("span", "timeline-swatch");
      swatch.style.backgroundColor = colors.get(key);
      item.append(
        swatch,
        document.createTextNode(`${worker} · ${client} · ${formatHours(getClientWeeklyMinutes(clientConfig))} h/week`)
      );
      legend.append(item);
    }
    if (scheduleGroups.some(({ clientConfig }) => clientConfig.enabled === false ||
        Object.entries(clientConfig).some(([shiftName, shift]) =>
          shiftName !== "payload" && shiftName !== "enabled" && shift.enabled === false
        ))) {
      const item = element("span", "timeline-legend-item");
      const swatch = element("span", "timeline-swatch timeline-swatch-disabled");
      item.append(swatch, document.createTextNode("Disabled (not scheduled)"));
      legend.append(item);
    }

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "weekly-timeline");
    svg.setAttribute("viewBox", "0 0 960 570");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", translate("Selected workers' weekly schedules, days across and time from midnight to midnight"));
    const plot = { left: 56, top: 52, width: 896, height: 480 };
    const columnWidth = plot.width / 7;
    const hourHeight = plot.height / 24;
    const svgNode = (tag, attributes, text) => {
      const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const [key, value] of Object.entries(attributes || {})) node.setAttribute(key, value);
      if (text !== undefined) node.textContent = translate(text);
      return node;
    };

    weekdays.forEach(([, label], index) => {
      const x = plot.left + index * columnWidth + columnWidth / 2;
      svg.append(svgNode("text", { x, y: 30, class: "timeline-day-label", "text-anchor": "middle" }, label));
      svg.append(svgNode("line", {
        x1: plot.left + index * columnWidth,
        y1: plot.top,
        x2: plot.left + index * columnWidth,
        y2: plot.top + plot.height,
        class: "timeline-day-grid"
      }));
    });
    svg.append(svgNode("line", {
      x1: plot.left + plot.width,
      y1: plot.top,
      x2: plot.left + plot.width,
      y2: plot.top + plot.height,
      class: "timeline-day-grid"
    }));
    for (let hour = 0; hour <= 24; hour += 2) {
      const y = plot.top + hour * hourHeight;
      svg.append(svgNode("line", {
        x1: plot.left,
        y1: y,
        x2: plot.left + plot.width,
        y2: y,
        class: hour % 4 === 0 ? "timeline-hour-grid major" : "timeline-hour-grid"
      }));
      if (hour % 4 === 0) {
        svg.append(svgNode("text", {
          x: plot.left - 8,
          y: y + 4,
          class: "timeline-time-label",
          "text-anchor": "end"
        }, `${String(hour).padStart(2, "0")}:00`));
      }
    }

    const warnings = [];
    for (const { worker, client, key, clientConfig } of scheduleGroups) {
      for (const [shiftName, shift] of Object.entries(clientConfig)) {
        if (shiftName === "payload" || shiftName === "enabled") continue;
        for (const warning of getShiftWarnings(shift)) {
          warnings.push(`${worker} · ${client} · ${shiftName}: ${warning}`);
        }
        if (!shift.Start?.cron_local || !shift.End?.cron_local) continue;
        const startCron = shift.Start.cron_local;
        const endCron = shift.End.cron_local;
        const startDays = parseWeekdays(startCron.week_day);
        const endDays = parseWeekdays(endCron.week_day);
        const shiftDuration = getShiftDuration(shift);
        if (!startDays || !endDays || !shiftDuration) continue;
        const startMinute = Number(startCron.hour) * 60 + Number(startCron.minute);
        const duration = shiftDuration.minutes;
        for (const day of startDays) {
          const dayIndex = Number(day) - 1;
          let remaining = duration;
          let offset = startMinute;
          let currentDay = dayIndex;
          while (remaining > 0) {
            const visible = Math.min(remaining, 1440 - offset);
            const x = plot.left + currentDay * columnWidth + 3;
            const y = plot.top + offset / 60 * hourHeight;
            const height = visible / 60 * hourHeight;
            const enabled = clientConfig.enabled !== false && shift.enabled !== false;
            const rectangle = svgNode("rect", {
              x,
              y,
              width: columnWidth - 6,
              height: Math.max(height, 2),
              rx: 4,
              fill: colors.get(key),
              class: enabled ? "timeline-block" : "timeline-block timeline-block-disabled"
            });
            const title = svgNode(
              "title",
              {},
              `${enabled ? "" : `${translate("Disabled")} · `}${worker} · ${client} · ${shiftName} · ${translate(weekdays[currentDay][1])} ${String(Math.floor(offset / 60)).padStart(2, "0")}:${String(offset % 60).padStart(2, "0")}–${String(Math.floor((offset + visible) / 60)).padStart(2, "0")}:${String((offset + visible) % 60).padStart(2, "0")} · ${formatHours(duration)} h shift`
            );
            rectangle.append(title);
            svg.append(rectangle);
            if (height >= 44) {
              const label = svgNode("text", {
                x: x + 5,
                y: y + 14,
                class: "timeline-block-label"
              });
              const lineLabel = (value) => value.length > 18 ? `${value.slice(0, 17)}…` : value;
              label.append(
                svgNode("tspan", { x: x + 5, dy: 0 }, lineLabel(worker)),
                svgNode("tspan", { x: x + 5, dy: 12 }, lineLabel(client)),
                svgNode("tspan", { x: x + 5, dy: 12 }, `${formatHours(duration)} h`)
              );
              svg.append(label);
            } else if (height >= 18) {
              svg.append(svgNode("text", {
                x: x + (columnWidth - 6) / 2,
                y: y + height / 2 + 3,
                class: "timeline-block-label timeline-block-hours",
                "text-anchor": "middle"
              }, `${formatHours(duration)} h`));
            }
            remaining -= visible;
            currentDay = (currentDay + 1) % 7;
            offset = 0;
          }
        }
      }
    }
    panel.append(legend, svg);
    if (warnings.length) {
      panel.append(element("p", "timeline-warning", [...new Set(warnings)].join(" ")));
    }
    return { panel };
  }

  function addSchedule(employee, client, clientConfig) {
    let number = 1;
    let name = `SHIFT_${number}`;
    while (Object.hasOwn(clientConfig, name)) {
      number += 1;
      name = `SHIFT_${number}`;
    }

    const makePhase = (phase, hour) => ({
      description: `${employee} ${client} ${name} ${phase.toLowerCase()}`,
      cron_local: {
        minute: "0",
        hour: String(hour),
        day: "?",
        month: "*",
        week_day: "2",
        year: "*"
      }
    });
    clientConfig[name] = {
      enabled: true,
      Start: makePhase("Start", 9),
      End: makePhase("End", 17)
    };
    markChanged();
    render();
    setStatus("Added a Monday 09:00–17:00 schedule. Edit its days and times before saving.");
  }

  function scheduledPhaseCount(source) {
    let count = 0;
    for (const [worker, workerConfig] of Object.entries(source || {})) {
      if (worker === "timezone" || worker === "skip_dates") continue;
      count += scheduledPhaseCountInWorker(workerConfig);
    }
    return count;
  }

  function scheduledPhaseCountInWorker(workerConfig) {
    return Object.values(workerConfig).reduce(
      (count, clientConfig) => count + scheduledPhaseCountInClient(clientConfig),
      0
    );
  }

  function scheduledPhaseCountInClient(clientConfig) {
    return Object.entries(clientConfig).reduce((count, [shiftName, shift]) => {
      if (shiftName === "payload" || shiftName === "enabled") return count;
      return count + ["Start", "End"].filter((phase) => Boolean(shift[phase])).length;
    }, 0);
  }

  function lock() {
    password = "";
    config = null;
    availableWorkers = [];
    readOnly = false;
    changed = false;
    passwordInput.value = "";
    scheduleList.replaceChildren();
    loginPanel.classList.remove("hidden");
    editorPanel.classList.add("hidden");
    logoutButton.classList.add("hidden");
    setStatus("");
  }

  document.querySelector("#login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!apiUrl) {
      setStatus("The API URL has not been configured yet.", "error");
      return;
    }
    password = passwordInput.value;
    setStatus("Loading schedule…");
    try {
      const result = await request("GET");
      config = result.config;
      readOnly = result.read_only === true;
      config.timezone = scheduleTimezone;
      initializeCollapsedSections(config);
      const hasWorkerDirectory = Array.isArray(result.available_workers);
      availableWorkers = hasWorkerDirectory
        ? result.available_workers
        : Object.keys(config).filter((key) => key !== "timezone" && key !== "skip_dates");
      render();
      loginPanel.classList.add("hidden");
      editorPanel.classList.remove("hidden");
      logoutButton.classList.remove("hidden");
      saveButton.disabled = true;
      changed = false;
      setStatus(
        readOnly
          ? `Read-only access · all times ${scheduleTimezone}`
          : hasWorkerDirectory
            ? `Loaded · all times ${scheduleTimezone}`
            : `Loaded · all times ${scheduleTimezone} · worker choices limited until the API is updated`
      );
    } catch (error) {
      password = "";
      readOnly = false;
      setStatus(error.message, "error");
    }
  });

  addWorkerButton.addEventListener("click", () => {
    updateAddWorkerOptions();
    if (newWorkerSelect.options.length === 0) {
      setStatus("The API must provide unassigned XML-configured workers before you can add one.", "error");
      return;
    }
    updateNewWorkerTemplates();
    addWorkerDialog.showModal();
  });
  newWorkerSelect.addEventListener("change", updateNewWorkerTemplates);
  for (const phase of ["start", "end"]) {
    document.querySelector(`#new-${phase}-env`).addEventListener("change", (event) => {
      document.querySelector(`[data-warning-for="new-${phase}-env"]`).hidden =
        event.currentTarget.value !== "prod";
    });
  }
  addWorkerForm.addEventListener("submit", addWorkerFromForm);
  document.querySelector("#close-add-worker").addEventListener("click", () => addWorkerDialog.close());
  document.querySelector("#cancel-add-worker").addEventListener("click", () => addWorkerDialog.close());

  saveButton.addEventListener("click", async () => {
    if (!changed) return;
    saveButton.disabled = true;
    setStatus("Saving and updating call schedules…");
    try {
      await request("PUT", { config });
      changed = false;
      setStatus("Saved. EventBridge schedules are up to date.", "success");
    } catch (error) {
      saveButton.disabled = false;
      setStatus(error.message, "error");
    }
  });

  logoutButton.addEventListener("click", lock);
})();
