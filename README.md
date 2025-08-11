# Repro for issue 8995

## Versions

firebase-tools: v14.12.0<br>
node: v20.19.1<br>
platform: macOS

## Steps to reproduce

1. Run `firebase emulators:start --project demo-project`
2. After the emulators spin up, open "http://127.0.0.1:5000"
3. Click "Create User"
   - Should output

```
Created user foo.bar@.test.com
```

4. Click "Call Function"
   - Should output

```
function output:
{
"data": {
"status": "success"
}
}
```
