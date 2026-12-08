exports.handler = async (event) => {
  const password = (event.queryStringParameters && event.queryStringParameters.password) || '';
  const url = process.env.APPS_SCRIPT_URL + '?password=' + encodeURIComponent(password);
  try {
    const res = await fetch(url);
    const text = await res.text();
    return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: text };
  } catch (err) {
    return { statusCode: 500, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, error: String(err) }) };
  }
};
