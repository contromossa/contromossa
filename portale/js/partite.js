(function () {
  var PIECES = window.CM_PIECES = {"wp":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PHBhdGggZD0iTTIyLjUgOWMtMi4yMSAwLTQgMS43OS00IDQgMCAuODkuMjkgMS43MS43OCAyLjM4QzE3LjMzIDE2LjUgMTYgMTguNTkgMTYgMjFjMCAyLjAzLjk0IDMuODQgMi40MSA1LjAzLTMgMS4wNi03LjQxIDUuNTUtNy40MSAxMy40N2gyM2MwLTcuOTItNC40MS0xMi40MS03LjQxLTEzLjQ3IDEuNDctMS4xOSAyLjQxLTMgMi40MS01LjAzIDAtMi40MS0xLjMzLTQuNS0zLjI4LTUuNjIuNDktLjY3Ljc4LTEuNDkuNzgtMi4zOCAwLTIuMjEtMS43OS00LTQtNHoiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvc3ZnPg==","wb":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxnIGZpbGw9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJidXR0Ij48cGF0aCBkPSJNOSAzNmMzLjM5LS45NyAxMC4xMS40MyAxMy41LTIgMy4zOSAyLjQzIDEwLjExIDEuMDMgMTMuNSAyIDAgMCAxLjY1LjU0IDMgMi0uNjguOTctMS42NS45OS0zIC41LTMuMzktLjk3LTEwLjExLjQ2LTEzLjUtMS0zLjM5IDEuNDYtMTAuMTEuMDMtMTMuNSAxLTEuMzU0LjQ5LTIuMzIzLjQ3LTMtLjUgMS4zNTQtMS45NCAzLTIgMy0yeiIvPjxwYXRoIGQ9Ik0xNSAzMmMyLjUgMi41IDEyLjUgMi41IDE1IDAgLjUtMS41IDAtMiAwLTIgMC0yLjUtMi41LTQtMi41LTQgNS41LTEuNSA2LTExLjUtNS0xNS41LTExIDQtMTAuNSAxNC01IDE1LjUgMCAwLTIuNSAxLjUtMi41IDQgMCAwLS41LjUgMCAyeiIvPjxwYXRoIGQ9Ik0yNSA4YTIuNSAyLjUgMCAxIDEtNSAwIDIuNSAyLjUgMCAxIDEgNSAweiIvPjwvZz48cGF0aCBkPSJNMTcuNSAyNmgxME0xNSAzMGgxNW0tNy41LTE0LjV2NU0yMCAxOGg1IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIi8+PC9nPjwvc3ZnPg==","wn":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0yMiAxMGMxMC41IDEgMTYuNSA4IDE2IDI5SDE1YzAtOSAxMC02LjUgOC0yMSIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yNCAxOGMuMzggMi45MS01LjU1IDcuMzctOCA5LTMgMi0yLjgyIDQuMzQtNSA0LTEuMDQyLS45NCAxLjQxLTMuMDQgMC0zLTEgMCAuMTkgMS4yMy0xIDItMSAwLTQuMDAzIDEtNC00IDAtMiA2LTEyIDYtMTJzMS44OS0xLjkgMi0zLjVjLS43My0uOTk0LS41LTItLjUtMyAxLTEgMyAyLjUgMyAyLjVoMnMuNzgtMS45OTIgMi41LTNjMSAwIDEgMyAxIDMiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNOS41IDI1LjVhLjUuNSAwIDEgMS0xIDAgLjUuNSAwIDEgMSAxIDB6bTUuNDMzLTkuNzVhLjUgMS41IDMwIDEgMS0uODY2LS41LjUgMS41IDMwIDEgMSAuODY2LjV6IiBmaWxsPSIjMDAwIi8+PC9nPjwvc3ZnPg==","wr":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PGcgZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik05IDM5aDI3di0zSDl2M3ptMy0zdi00aDIxdjRIMTJ6bS0xLTIyVjloNHYyaDVWOWg1djJoNVY5aDR2NSIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiLz48cGF0aCBkPSJNMzQgMTRsLTMgM0gxNGwtMy0zIi8+PHBhdGggZD0iTTMxIDE3djEyLjVIMTRWMTciIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIi8+PHBhdGggZD0iTTMxIDI5LjVsMS41IDIuNWgtMjBsMS41LTIuNSIvPjxwYXRoIGQ9Ik0xMSAxNGgyMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIvPjwvZz48L3N2Zz4=","wq":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PGcgZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik04IDEyYTIgMiAwIDEgMS00IDAgMiAyIDAgMSAxIDQgMHptMTYuNS00LjVhMiAyIDAgMSAxLTQgMCAyIDIgMCAxIDEgNCAwek00MSAxMmEyIDIgMCAxIDEtNCAwIDIgMiAwIDEgMSA0IDB6TTE2IDguNWEyIDIgMCAxIDEtNCAwIDIgMiAwIDEgMSA0IDB6TTMzIDlhMiAyIDAgMSAxLTQgMCAyIDIgMCAxIDEgNCAweiIvPjxwYXRoIGQ9Ik05IDI2YzguNS0xLjUgMjEtMS41IDI3IDBsMi0xMi03IDExVjExbC01LjUgMTMuNS0zLTE1LTMgMTUtNS41LTE0VjI1TDcgMTRsMiAxMnoiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTkgMjZjMCAyIDEuNSAyIDIuNSA0IDEgMS41IDEgMSAuNSAzLjUtMS41IDEtMS41IDIuNS0xLjUgMi41LTEuNSAxLjUuNSAyLjUuNSAyLjUgNi41IDEgMTYuNSAxIDIzIDAgMCAwIDEuNS0xIDAtMi41IDAgMCAuNS0xLjUtMS0yLjUtLjUtMi41LS41LTIgLjUtMy41IDEtMiAyLjUtMiAyLjUtNC04LjUtMS41LTE4LjUtMS41LTI3IDB6IiBzdHJva2UtbGluZWNhcD0iYnV0dCIvPjxwYXRoIGQ9Ik0xMS41IDMwYzMuNS0xIDE4LjUtMSAyMiAwTTEyIDMzLjVjNi0xIDE1LTEgMjEgMCIgZmlsbD0ibm9uZSIvPjwvZz48L3N2Zz4=","wk":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0yMi41IDExLjYzVjZNMjAgOGg1IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIi8+PHBhdGggZD0iTTIyLjUgMjVzNC41LTcuNSAzLTEwLjVjMCAwLTEtMi41LTMtMi41cy0zIDIuNS0zIDIuNWMtMS41IDMgMyAxMC41IDMgMTAuNSIgZmlsbD0iI2ZmZiIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiLz48cGF0aCBkPSJNMTEuNSAzN2M1LjUgMy41IDE1LjUgMy41IDIxIDB2LTdzOS00LjUgNi0xMC41Yy00LTYuNS0xMy41LTMuNS0xNiA0VjI3di0zLjVjLTMuNS03LjUtMTMtMTAuNS0xNi00LTMgNiA1IDEwIDUgMTBWMzd6IiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTExLjUgMzBjNS41LTMgMTUuNS0zIDIxIDBtLTIxIDMuNWM1LjUtMyAxNS41LTMgMjEgMG0tMjEgMy41YzUuNS0zIDE1LjUtMyAyMSAwIi8+PC9nPjwvc3ZnPg==","bp":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PHBhdGggZD0iTTIyLjUgOWMtMi4yMSAwLTQgMS43OS00IDQgMCAuODkuMjkgMS43MS43OCAyLjM4QzE3LjMzIDE2LjUgMTYgMTguNTkgMTYgMjFjMCAyLjAzLjk0IDMuODQgMi40MSA1LjAzLTMgMS4wNi03LjQxIDUuNTUtNy40MSAxMy40N2gyM2MwLTcuOTItNC40MS0xMi40MS03LjQxLTEzLjQ3IDEuNDctMS4xOSAyLjQxLTMgMi40MS01LjAzIDAtMi40MS0xLjMzLTQuNS0zLjI4LTUuNjIuNDktLjY3Ljc4LTEuNDkuNzgtMi4zOCAwLTIuMjEtMS43OS00LTQtNHoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvc3ZnPg==","bb":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxnIGZpbGw9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ij48cGF0aCBkPSJNOSAzNmMzLjM5LS45NyAxMC4xMS40MyAxMy41LTIgMy4zOSAyLjQzIDEwLjExIDEuMDMgMTMuNSAyIDAgMCAxLjY1LjU0IDMgMi0uNjguOTctMS42NS45OS0zIC41LTMuMzktLjk3LTEwLjExLjQ2LTEzLjUtMS0zLjM5IDEuNDYtMTAuMTEuMDMtMTMuNSAxLTEuMzU0LjQ5LTIuMzIzLjQ3LTMtLjUgMS4zNTQtMS45NCAzLTIgMy0yeiIvPjxwYXRoIGQ9Ik0xNSAzMmMyLjUgMi41IDEyLjUgMi41IDE1IDAgLjUtMS41IDAtMiAwLTIgMC0yLjUtMi41LTQtMi41LTQgNS41LTEuNSA2LTExLjUtNS0xNS41LTExIDQtMTAuNSAxNC01IDE1LjUgMCAwLTIuNSAxLjUtMi41IDQgMCAwLS41LjUgMCAyeiIvPjxwYXRoIGQ9Ik0yNSA4YTIuNSAyLjUgMCAxIDEtNSAwIDIuNSAyLjUgMCAxIDEgNSAweiIvPjwvZz48cGF0aCBkPSJNMTcuNSAyNmgxME0xNSAzMGgxNW0tNy41LTE0LjV2NU0yMCAxOGg1IiBzdHJva2U9IiNlY2VjZWMiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiLz48L2c+PC9zdmc+","bn":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0yMiAxMGMxMC41IDEgMTYuNSA4IDE2IDI5SDE1YzAtOSAxMC02LjUgOC0yMSIgZmlsbD0iIzAwMCIvPjxwYXRoIGQ9Ik0yNCAxOGMuMzggMi45MS01LjU1IDcuMzctOCA5LTMgMi0yLjgyIDQuMzQtNSA0LTEuMDQyLS45NCAxLjQxLTMuMDQgMC0zLTEgMCAuMTkgMS4yMy0xIDItMSAwLTQuMDAzIDEtNC00IDAtMiA2LTEyIDYtMTJzMS44OS0xLjkgMi0zLjVjLS43My0uOTk0LS41LTItLjUtMyAxLTEgMyAyLjUgMyAyLjVoMnMuNzgtMS45OTIgMi41LTNjMSAwIDEgMyAxIDMiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNOS41IDI1LjVhLjUuNSAwIDEgMS0xIDAgLjUuNSAwIDEgMSAxIDB6bTUuNDMzLTkuNzVhLjUgMS41IDMwIDEgMS0uODY2LS41LjUgMS41IDMwIDEgMSAuODY2LjV6IiBmaWxsPSIjZWNlY2VjIiBzdHJva2U9IiNlY2VjZWMiLz48cGF0aCBkPSJNMjQuNTUgMTAuNGwtLjQ1IDEuNDUuNS4xNWMzLjE1IDEgNS42NSAyLjQ5IDcuOSA2Ljc1UzM1Ljc1IDI5LjA2IDM1LjI1IDM5bC0uMDUuNWgyLjI1bC4wNS0uNWMuNS0xMC4wNi0uODgtMTYuODUtMy4yNS0yMS4zNC0yLjM3LTQuNDktNS43OS02LjY0LTkuMTktNy4xNmwtLjUxLS4xeiIgZmlsbD0iI2VjZWNlYyIgc3Ryb2tlPSJub25lIi8+PC9nPjwvc3ZnPg==","br":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik05IDM5aDI3di0zSDl2M3ptMy41LTdsMS41LTIuNWgxN2wxLjUgMi41aC0yMHptLS41IDR2LTRoMjF2NEgxMnoiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTE0IDI5LjV2LTEzaDE3djEzSDE0eiIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiLz48cGF0aCBkPSJNMTQgMTYuNUwxMSAxNGgyM2wtMyAyLjVIMTR6TTExIDE0VjloNHYyaDVWOWg1djJoNVY5aDR2NUgxMXoiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTEyIDM1LjVoMjFtLTIwLTRoMTltLTE4LTJoMTdtLTE3LTEzaDE3TTExIDE0aDIzIiBmaWxsPSJub25lIiBzdHJva2U9IiNlY2VjZWMiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIvPjwvZz48L3N2Zz4=","bq":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxnIHN0cm9rZT0ibm9uZSI+PGNpcmNsZSBjeD0iNiIgY3k9IjEyIiByPSIyLjc1Ii8+PGNpcmNsZSBjeD0iMTQiIGN5PSI5IiByPSIyLjc1Ii8+PGNpcmNsZSBjeD0iMjIuNSIgY3k9IjgiIHI9IjIuNzUiLz48Y2lyY2xlIGN4PSIzMSIgY3k9IjkiIHI9IjIuNzUiLz48Y2lyY2xlIGN4PSIzOSIgY3k9IjEyIiByPSIyLjc1Ii8+PC9nPjxwYXRoIGQ9Ik05IDI2YzguNS0xLjUgMjEtMS41IDI3IDBsMi41LTEyLjVMMzEgMjVsLS4zLTE0LjEtNS4yIDEzLjYtMy0xNC41LTMgMTQuNS01LjItMTMuNkwxNCAyNSA2LjUgMTMuNSA5IDI2eiIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiLz48cGF0aCBkPSJNOSAyNmMwIDIgMS41IDIgMi41IDQgMSAxLjUgMSAxIC41IDMuNS0xLjUgMS0xLjUgMi41LTEuNSAyLjUtMS41IDEuNS41IDIuNS41IDIuNSA2LjUgMSAxNi41IDEgMjMgMCAwIDAgMS41LTEgMC0yLjUgMCAwIC41LTEuNS0xLTIuNS0uNS0yLjUtLjUtMiAuNS0zLjUgMS0yIDIuNS0yIDIuNS00LTguNS0xLjUtMTguNS0xLjUtMjcgMHoiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTExIDM4LjVhMzUgMzUgMSAwIDAgMjMgMCIgZmlsbD0ibm9uZSIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiLz48cGF0aCBkPSJNMTEgMjlhMzUgMzUgMSAwIDEgMjMgMG0tMjEuNSAyLjVoMjBtLTIxIDNhMzUgMzUgMSAwIDAgMjIgMG0tMjMgM2EzNSAzNSAxIDAgMCAyNCAwIiBmaWxsPSJub25lIiBzdHJva2U9IiNlY2VjZWMiLz48L2c+PC9zdmc+","bk":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NSIgaGVpZ2h0PSI0NSI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0yMi41IDExLjYzVjYiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiLz48cGF0aCBkPSJNMjIuNSAyNXM0LjUtNy41IDMtMTAuNWMwIDAtMS0yLjUtMy0yLjVzLTMgMi41LTMgMi41Yy0xLjUgMyAzIDEwLjUgMyAxMC41IiBmaWxsPSIjMDAwIiBzdHJva2UtbGluZWNhcD0iYnV0dCIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIvPjxwYXRoIGQ9Ik0xMS41IDM3YzUuNSAzLjUgMTUuNSAzLjUgMjEgMHYtN3M5LTQuNSA2LTEwLjVjLTQtNi41LTEzLjUtMy41LTE2IDRWMjd2LTMuNWMtMy41LTcuNS0xMy0xMC41LTE2LTQtMyA2IDUgMTAgNSAxMFYzN3oiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMjAgOGg1IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIi8+PHBhdGggZD0iTTMyIDI5LjVzOC41LTQgNi4wMy05LjY1QzM0LjE1IDE0IDI1IDE4IDIyLjUgMjQuNWwuMDEgMi4xLS4wMS0yLjFDMjAgMTggOS45MDYgMTQgNi45OTcgMTkuODVjLTIuNDk3IDUuNjUgNC44NTMgOSA0Ljg1MyA5IiBzdHJva2U9IiNlY2VjZWMiLz48cGF0aCBkPSJNMTEuNSAzMGM1LjUtMyAxNS41LTMgMjEgMG0tMjEgMy41YzUuNS0zIDE1LjUtMyAyMSAwbS0yMSAzLjVjNS41LTMgMTUuNS0zIDIxIDAiIHN0cm9rZT0iI2VjZWNlYyIvPjwvZz48L3N2Zz4="};
  var GAMES = [{"id":"legal-1750","white":"François Légal","black":"Saint Brie","event":"Partita amichevole (il «matto di Légal»)","place":"Parigi","year":1750,"result":"1-0","moves":"1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6 5.Nxe5 Bxd1 6.Bxf7+ Ke7 7.Nd5#"},{"id":"immortal-1851","white":"Adolf Anderssen","black":"Lionel Kieseritzky","event":"Partita amichevole («La Immortale»)","place":"Londra","year":1851,"result":"1-0","moves":"1.e4 e5 2.f4 exf4 3.Bc4 Qh4+ 4.Kf1 b5 5.Bxb5 Nf6 6.Nf3 Qh6 7.d3 Nh5 8.Nh4 Qg5 9.Nf5 c6 10.g4 Nf6 11.Rg1 cxb5 12.h4 Qg6 13.h5 Qg5 14.Qf3 Ng8 15.Bxf4 Qf6 16.Nc3 Bc5 17.Nd5 Qxb2 18.Bd6 Bxg1 19.e5 Qxa1+ 20.Ke2 Na6 21.Nxg7+ Kd8 22.Qf6+ Nxf6 23.Be7#"},{"id":"evergreen-1852","white":"Adolf Anderssen","black":"Jean Dufresne","event":"Partita amichevole («La Sempreverde»)","place":"Berlino","year":1852,"result":"1-0","moves":"1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3 Ba5 6.d4 exd4 7.O-O d3 8.Qb3 Qf6 9.e5 Qg6 10.Re1 Nge7 11.Ba3 b5 12.Qxb5 Rb8 13.Qa4 Bb6 14.Nbd2 Bb7 15.Ne4 Qf5 16.Bxd3 Qh5 17.Nf6+ gxf6 18.exf6 Rg8 19.Rad1 Qxf3 20.Rxe7+ Nxe7 21.Qxd7+ Kxd7 22.Bf5+ Ke8 23.Bd7+ Kf8 24.Bxe7#"},{"id":"opera-1858","white":"Paul Morphy","black":"Duca di Brunswick e conte Isouard","event":"Partita all'Opera («La partita dell'Opera»)","place":"Parigi","year":1858,"result":"1-0","moves":"1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#"},{"id":"rotlewi-1907","white":"Georg Rotlewi","black":"Akiba Rubinstein","event":"Torneo di Łódź («La Gioiello di Rubinstein»)","place":"Łódź","year":1907,"result":"0-1","moves":"1.d4 d5 2.Nf3 e6 3.e3 c5 4.c4 Nc6 5.Nc3 Nf6 6.dxc5 Bxc5 7.a3 a6 8.b4 Bd6 9.Bb2 O-O 10.Qd2 Qe7 11.Bd3 dxc4 12.Bxc4 b5 13.Bd3 Rd8 14.Qe2 Bb7 15.O-O Ne5 16.Nxe5 Bxe5 17.f4 Bc7 18.e4 Rac8 19.e5 Bb6+ 20.Kh1 Ng4 21.Be4 Qh4 22.g3 Rxc3 23.gxh4 Rd2 24.Qxd2 Bxe4+ 25.Qg2 Rh3"},{"id":"reti-1910","white":"Richard Réti","black":"Savielly Tartakower","event":"Partita di Vienna","place":"Vienna","year":1910,"result":"1-0","moves":"1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Qd3 e5 6.dxe5 Qa5+ 7.Bd2 Qxe5 8.O-O-O Nxe4 9.Qd8+ Kxd8 10.Bg5+ Kc7 11.Bd8#"},{"id":"lasker-thomas-1912","white":"Edward Lasker","black":"George Thomas","event":"Torneo di Londra («Il sacrificio di donna»)","place":"Londra","year":1912,"result":"1-0","moves":"1.d4 e6 2.Nf3 f5 3.Nc3 Nf6 4.Bg5 Be7 5.Bxf6 Bxf6 6.e4 fxe4 7.Nxe4 b6 8.Ne5 O-O 9.Bd3 Bb7 10.Qh5 Qe7 11.Qxh7+ Kxh7 12.Nxf6+ Kh6 13.Neg4+ Kg5 14.h4+ Kf4 15.g3+ Kf3 16.Be2+ Kg2 17.Rh2+ Kg1 18.Kd2#"},{"id":"byrne-fischer-1956","white":"Donald Byrne","black":"Bobby Fischer","event":"Rosenwald Memorial («La partita del secolo»)","place":"New York","year":1956,"result":"0-1","moves":"1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.d4 O-O 5.Bf4 d5 6.Qb3 dxc4 7.Qxc4 c6 8.e4 Nbd7 9.Rd1 Nb6 10.Qc5 Bg4 11.Bg5 Na4 12.Qa3 Nxc3 13.bxc3 Nxe4 14.Bxe7 Qb6 15.Bc4 Nxc3 16.Bc5 Rfe8+ 17.Kf1 Be6 18.Bxb6 Bxc4+ 19.Kg1 Ne2+ 20.Kf1 Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ 23.Kg1 axb6 24.Qb4 Ra4 25.Qxb6 Nxd1 26.h3 Rxa2 27.Kh2 Nxf2 28.Re1 Rxe1 29.Qd8+ Bf8 30.Nxe1 Bd5 31.Nf3 Ne4 32.Qb8 b5 33.h4 h5 34.Ne5 Kg7 35.Kg1 Bc5+ 36.Kf1 Ng3+ 37.Ke1 Bb4+ 38.Kd1 Bb3+ 39.Kc1 Ne2+ 40.Kb1 Nc3+ 41.Kc1 Rc2#"},{"id":"fischer-spassky-1972","white":"Bobby Fischer","black":"Boris Spassky","event":"Campionato del mondo, partita 6","place":"Reykjavik","year":1972,"result":"1-0","moves":"1.c4 e6 2.Nf3 d5 3.d4 Nf6 4.Nc3 Be7 5.Bg5 O-O 6.e3 h6 7.Bh4 b6 8.cxd5 Nxd5 9.Bxe7 Qxe7 10.Nxd5 exd5 11.Rc1 Be6 12.Qa4 c5 13.Qa3 Rc8 14.Bb5 a6 15.dxc5 bxc5 16.O-O Ra7 17.Be2 Nd7 18.Nd4 Qf8 19.Nxe6 fxe6 20.e4 d4 21.f4 Qe7 22.e5 Rb8 23.Bc4 Kh8 24.Qh3 Nf8 25.b3 a5 26.f5 exf5 27.Rxf5 Nh7 28.Rcf1 Qd8 29.Qg3 Re7 30.h4 Rbb7 31.e6 Rbc7 32.Qe5 Qe8 33.a4 Qd8 34.R1f2 Qe8 35.R2f3 Qd8 36.Bd3 Qe8 37.Qe4 Nf6 38.Rxf6 gxf6 39.Rxf6 Kg8 40.Bc4 Kh8 41.Qf4"},{"id":"karpov-kasparov-1985","white":"Anatoly Karpov","black":"Garry Kasparov","event":"Campionato del mondo, partita 24","place":"Mosca","year":1985,"result":"0-1","moves":"1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 Nc6 5.Nb5 d6 6.c4 Nf6 7.N1c3 a6 8.Na3 d5 9.cxd5 exd5 10.exd5 Nb4 11.Be2 Bc5 12.O-O O-O 13.Bf3 Bf5 14.Bg5 Re8 15.Qd2 b5 16.Rad1 Nd3 17.Nab1 h6 18.Bh4 b4 19.Na4 Bd6 20.Bg3 Rc8 21.b3 g5 22.Bxd6 Qxd6 23.g3 Nd7 24.Bg2 Qf6 25.a3 a5 26.axb4 axb4 27.Qa2 Bg6 28.d6 g4 29.Qd2 Kg7 30.f3 Qxd6 31.fxg4 Qd4+ 32.Kh1 Nf6 33.Rf4 Ne4 34.Qxd3 Nf2+ 35.Rxf2 Bxd3 36.Rfd2 Qe3 37.Rxd3 Rc1 38.Nb2 Qf2 39.Nd2 Rxd1+ 40.Nxd1 Re1+"},{"id":"deepblue-1997","white":"Deep Blue","black":"Garry Kasparov","event":"Match Deep Blue – Kasparov, partita 6","place":"New York","year":1997,"result":"1-0","moves":"1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Ng5 Ngf6 6.Bd3 e6 7.N1f3 h6 8.Nxe6 Qe7 9.O-O fxe6 10.Bg6+ Kd8 11.Bf4 b5 12.a4 Bb7 13.Re1 Nd5 14.Bg3 Kc8 15.axb5 cxb5 16.Qd3 Bc6 17.Bf5 exf5 18.Rxe7 Bxe7 19.c4"},{"id":"kasparov-topalov-1999","white":"Garry Kasparov","black":"Veselin Topalov","event":"Torneo di Wijk aan Zee","place":"Wijk aan Zee","year":1999,"result":"1-0","moves":"1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 Bg7 5.Qd2 c6 6.f3 b5 7.Nge2 Nbd7 8.Bh6 Bxh6 9.Qxh6 Bb7 10.a3 e5 11.O-O-O Qe7 12.Kb1 a6 13.Nc1 O-O-O 14.Nb3 exd4 15.Rxd4 c5 16.Rd1 Nb6 17.g3 Kb8 18.Na5 Ba8 19.Bh3 d5 20.Qf4+ Ka7 21.Rhe1 d4 22.Nd5 Nbxd5 23.exd5 Qd6 24.Rxd4 cxd4 25.Re7+ Kb6 26.Qxd4+ Kxa5 27.b4+ Ka4 28.Qc3 Qxd5 29.Ra7 Bb7 30.Rxb7 Qc4 31.Qxf6 Kxa3 32.Qxa6+ Kxb4 33.c3+ Kxc3 34.Qa1+ Kd2 35.Qb2+ Kd1 36.Bf1 Rd2 37.Rd7 Rxd7 38.Bxc4 bxc4 39.Qxh8 Rd3 40.Qa8 c3 41.Qa4+ Ke1 42.f4 f5 43.Kc1 Rd2 44.Qa7"}];
  var state = { game: null, positions: [], ply: 0, flipped: false, timer: null, query: '' };

  function $(id) { return document.getElementById(id); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  function buildPositions(game) {
    var chess = new window.Chess();
    var list = [{ board: chess.board(), san: '', from: null, to: null }];
    var toks = game.moves.replace(/\d+\.(\.\.)?/g, ' ').trim().split(/\s+/).filter(Boolean);
    for (var i = 0; i < toks.length; i++) {
      var m = chess.move(toks[i]);
      list.push({ board: chess.board(), san: m.san, from: m.from, to: m.to });
    }
    return list;
  }

  function sqName(file, rank) { return 'abcdefgh'[file] + (rank + 1); }

  function renderBoard() {
    var pos = state.positions[state.ply];
    var el = $('gv-board');
    if (!pos || !el) return;
    var html = '';
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var row = state.flipped ? 7 - r : r;
        var col = state.flipped ? 7 - c : c;
        var cell = pos.board[row][col];
        var rank = 7 - row;
        var name = sqName(col, rank);
        var light = (row + col) % 2 === 0;
        var hl = (name === pos.from || name === pos.to) ? ' gv-hl' : '';
        var coord = '';
        if (c === 0) coord += '<span class="gv-rank">' + (rank + 1) + '</span>';
        if (r === 7) coord += '<span class="gv-file">' + 'abcdefgh'[col] + '</span>';
        var piece = cell ? '<img alt="" draggable="false" src="' + PIECES[cell.color + cell.type] + '">' : '';
        html += '<div class="gv-sq ' + (light ? 'gv-l' : 'gv-d') + hl + '">' + coord + piece + '</div>';
      }
    }
    el.innerHTML = html;
    var g = state.game;
    var total = state.positions.length - 1;
    var status = state.ply === 0 ? 'Posizione iniziale' :
      'Mossa ' + Math.ceil(state.ply / 2) + (state.ply % 2 ? ' (Bianco)' : ' (Nero)') + ': ' + pos.san;
    if (state.ply === total) status += ' · Risultato: ' + g.result;
    $('gv-status').textContent = status + '  [' + state.ply + '/' + total + ']';
    var cur = document.querySelector('.gv-mv.gv-cur');
    if (cur) cur.classList.remove('gv-cur');
    var next = document.querySelector('.gv-mv[data-ply="' + state.ply + '"]');
    if (next) {
      next.classList.add('gv-cur');
      var box = $('gv-moves');
      if (box && (next.offsetTop < box.scrollTop || next.offsetTop + next.offsetHeight > box.scrollTop + box.clientHeight)) {
        box.scrollTop = next.offsetTop - box.clientHeight / 2;
      }
    }
  }

  function renderMoves() {
    var html = '';
    for (var i = 1; i < state.positions.length; i++) {
      if (i % 2 === 1) html += '<span class="gv-num">' + Math.ceil(i / 2) + '.</span>';
      html += '<button type="button" class="gv-mv" data-ply="' + i + '">' + escHtml(state.positions[i].san) + '</button>';
    }
    $('gv-moves').innerHTML = html;
  }

  function stop() { if (state.timer) { clearInterval(state.timer); state.timer = null; } var b = $('gv-auto'); if (b) b.textContent = '▶ Riproduci'; }
  function goto_(n) {
    var total = state.positions.length - 1;
    state.ply = Math.max(0, Math.min(total, n));
    renderBoard();
  }
  function toggleAuto() {
    if (state.timer) { stop(); return; }
    if (state.ply >= state.positions.length - 1) goto_(0);
    $('gv-auto').textContent = '⏸ Pausa';
    state.timer = setInterval(function () {
      if (state.ply >= state.positions.length - 1) { stop(); return; }
      goto_(state.ply + 1);
    }, 1000);
  }

  // ------------------------------------------------------------ archivio storico
  var ECO = [['A00','A00','Aperture irregolari'],['A01','A01','Apertura Larsen'],['A02','A03','Apertura Bird'],['A04','A09','Apertura Réti'],
    ['A10','A39','Partita Inglese'],['A40','A44','Gioco di Donna, altre difese'],['A45','A49','Difese indiane, altre'],['A50','A79','Benoni e Benko'],
    ['A80','A99','Difesa Olandese'],['B00','B00','Difese irregolari contro 1.e4'],['B01','B01','Difesa Scandinava'],['B02','B05','Difesa Alekhine'],
    ['B06','B06','Difesa Moderna'],['B07','B09','Difesa Pirc'],['B10','B19','Difesa Caro-Kann'],['B20','B99','Difesa Siciliana'],
    ['C00','C19','Difesa Francese'],['C20','C20','Partita di Re, altre'],['C21','C22','Gambetto del Centro'],['C23','C24','Partita d\'Alfiere'],
    ['C25','C29','Partita Viennese'],['C30','C39','Gambetto di Re'],['C40','C40','Partita di Re, altre'],['C41','C41','Difesa Philidor'],
    ['C42','C43','Difesa Russa (Petrov)'],['C44','C45','Partita Scozzese'],['C46','C46','Tre Cavalli'],['C47','C49','Quattro Cavalli'],
    ['C50','C54','Partita Italiana'],['C55','C59','Difesa dei Due Cavalli'],['C60','C99','Partita Spagnola'],['D00','D05','Gioco di Donna, sistemi'],
    ['D06','D09','Gambetto di Donna, altre'],['D10','D19','Difesa Slava'],['D20','D29','Gambetto di Donna Accettato'],['D30','D69','Gambetto di Donna Rifiutato'],
    ['D70','D99','Difesa Grünfeld'],['E00','E09','Apertura Catalana'],['E10','E10','Difese indiane, altre'],['E11','E11','Difesa Bogo-Indiana'],
    ['E12','E19','Difesa Ovest-Indiana'],['E20','E59','Difesa Nimzo-Indiana'],['E60','E99','Difesa Est-Indiana']];
  function ecoName(code) {
    if (!/^[A-E]\d\d$/.test(code || '')) return '';
    for (var i = 0; i < ECO.length; i++) if (code >= ECO[i][0] && code <= ECO[i][1]) return ECO[i][2];
    return '';
  }
  function fmtNum(n) { return Number(n).toLocaleString('it-IT'); }
  function getJson(url) { return fetch('/' + url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }

  var AR = { info: null, players: null, loading: null, groups: {}, blocks: {}, player: null, games: [], limit: 100, suggest: [] };

  function loadInfo() {
    getJson('archivio/info.json').then(function (i) {
      AR.info = i;
      var k = document.getElementById('hero-archive-kpi');
      if (k) k.textContent = fmtNum(i.partite);
      renderList();
    }).catch(function () {
      var k = document.getElementById('hero-archive-kpi');
      if (k) k.textContent = String(GAMES.length);
      var c = $('gv-credit'); if (c) c.hidden = true;
    });
  }
  function loadPlayers() {
    if (AR.loading) return AR.loading;
    AR.loading = getJson('archivio/giocatori.json').then(function (list) {
      AR.players = list.map(function (x) { return { name: x[0], n: x[1], g: x[2], y0: x[3], y1: x[4], key: norm(x[0]) }; });
      renderList();
    }).catch(function () { AR.players = null; });
    return AR.loading;
  }

  function queryTokens(q) {
    return norm(q).replace(/\bvs\b|\bcontro\b|\bv\b/g, ' ').split(/[\s,;\-–—:.]+/).filter(function (t) { return t && t !== 'e'; });
  }
  function findPlayers(toks) {
    if (!AR.players || !toks.length) return [];
    var all = AR.players.filter(function (p) { return toks.every(function (t) { return p.key.indexOf(t) !== -1; }); });
    if (all.length) return all.slice(0, 8);
    // "Fischer Spassky": cerca il primo nome, l'altro diventa l'avversario
    return AR.players.filter(function (p) { return p.key.indexOf(toks[0]) !== -1; }).slice(0, 8);
  }

  function openPlayer(p, oppToks) {
    stop();
    AR.player = p; AR.games = []; AR.limit = 100;
    $('gv-arch').hidden = false;
    $('gv-player').textContent = p.name;
    $('gv-f-opp').value = (oppToks || []).join(' ');
    $('gv-f-col').value = ''; $('gv-f-from').value = ''; $('gv-f-to').value = '';
    $('gv-f-eco').innerHTML = '<option value="">Tutte</option>';
    $('gv-list').innerHTML = '<p class="deck-brass">Carico le partite…</p>';
    $('gv-count').textContent = '';
    var cached = AR.groups[p.g];
    (cached ? Promise.resolve(cached) : getJson('archivio/g/' + p.g + '.json')).then(function (grp) {
      AR.groups[p.g] = grp;
      if (AR.player !== p) return;
      AR.games = grp[p.name] || [];
      var seen = {}, names = [];
      AR.games.forEach(function (r) { var n = ecoName(r[5]); if (n && !seen[n]) { seen[n] = 1; names.push(n); } });
      names.sort();
      $('gv-f-eco').innerHTML = '<option value="">Tutte</option>' + names.map(function (n) { return '<option>' + escHtml(n) + '</option>'; }).join('');
      renderList();
    }).catch(function () {
      $('gv-list').innerHTML = '<p class="deck-brass">Non riesco a caricare le partite. Riprova tra poco.</p>';
    });
  }
  function closePlayer() {
    AR.player = null; AR.games = [];
    $('gv-arch').hidden = true;
    renderList();
  }

  function filteredGames() {
    var p = AR.player;
    var opp = queryTokens($('gv-f-opp').value);
    var col = $('gv-f-col').value;
    var from = parseInt($('gv-f-from').value, 10), to = parseInt($('gv-f-to').value, 10);
    var eco = $('gv-f-eco').value;
    return AR.games.filter(function (r) {
      var white = r[1] === p.name;
      if (col === 'w' && !white) return false;
      if (col === 'b' && white) return false;
      if (from && (!r[3] || r[3] < from)) return false;
      if (to && (!r[3] || r[3] > to)) return false;
      if (eco && ecoName(r[5]) !== eco) return false;
      if (opp.length) {
        var o = norm(white ? r[2] : r[1]);
        if (!opp.every(function (t) { return o.indexOf(t) !== -1; })) return false;
      }
      return true;
    });
  }

  function archiveItem(r) {
    var id = 'a' + r[0];
    var bits = [r[3] || 'anno ?', r[6], r[4], ecoName(r[5]) || r[5]].filter(Boolean).map(escHtml).join(' · ');
    return '<button type="button" class="gv-item' + (state.game && state.game.id === id ? ' gv-active' : '') + '" data-id="' + id + '">' +
      '<strong>' + escHtml(r[1]) + ' – ' + escHtml(r[2]) + '</strong><span>' + bits + '</span></button>';
  }

  // ------------------------------------------------------------ elenco e scelta

  function showGame(g) {
    stop();
    state.game = g;
    try { state.positions = buildPositions(g); }
    catch (e) { $('gv-status').textContent = 'Partita non leggibile.'; return; }
    state.ply = 0;
    $('gv-title').textContent = g.white + ' – ' + g.black;
    $('gv-sub').textContent = [g.event, g.place, g.year, g.result, g.opening].filter(Boolean).join(' · ');
    renderMoves();
    renderBoard();
    renderList();
  }

  function selectGame(id) {
    if (String(id).charAt(0) === 'a' && AR.info) {
      var gid = parseInt(String(id).slice(1), 10);
      var r = AR.games.filter(function (x) { return x[0] === gid; })[0];
      if (!r) return;
      var size = AR.info.blocco || 1000, b = Math.floor(gid / size);
      $('gv-status').textContent = 'Carico la partita…';
      (AR.blocks[b] ? Promise.resolve(AR.blocks[b]) : getJson('archivio/m/' + b + '.json')).then(function (arr) {
        AR.blocks[b] = arr;
        showGame({ id: id, white: r[1], black: r[2], event: r[6], place: '', year: r[3] || '', result: r[4], opening: ecoName(r[5]), moves: arr[gid % size] });
      }).catch(function () { $('gv-status').textContent = 'Non riesco a caricare la partita. Riprova tra poco.'; });
      return;
    }
    var g = GAMES.filter(function (x) { return x.id === id; })[0];
    if (g) showGame(g);
  }

  function matches(g) {
    var toks = queryTokens(state.query);
    if (!toks.length) return true;
    var hay = norm(g.white + ' ' + g.black + ' ' + g.event + ' ' + g.place + ' ' + g.year);
    return toks.every(function (t) { return hay.indexOf(t) !== -1; });
  }

  function classicItem(g) {
    return '<button type="button" class="gv-item' + (state.game && state.game.id === g.id ? ' gv-active' : '') + '" data-id="' + escHtml(g.id) + '">' +
      '<strong>' + escHtml(g.white) + ' – ' + escHtml(g.black) + '</strong>' +
      '<span>' + escHtml(g.event) + ' · ' + escHtml(g.year) + ' · ' + escHtml(g.result) + '</span></button>';
  }

  function renderList() {
    var list = $('gv-list');
    if (!list) return;
    if (AR.player) {
      var games = filteredGames();
      var shown = games.slice(0, AR.limit);
      list.innerHTML = shown.map(archiveItem).join('') +
        (games.length > shown.length ? '<button type="button" class="btn btn-secondary btn-sm gv-more" id="gv-more">Mostra altre ' + fmtNum(Math.min(100, games.length - shown.length)) + '</button>' : '') ||
        '<p class="deck-brass">Nessuna partita con questi filtri.</p>';
      $('gv-count').textContent = fmtNum(games.length) + ' di ' + fmtNum(AR.games.length) + ' partite';
      return;
    }
    var toks = queryTokens(state.query);
    var html = '';
    AR.suggest = [];
    if (toks.length && AR.players) {
      AR.suggest = findPlayers(toks);
      if (AR.suggest.length) {
        html += '<p class="gv-group">Giocatori nell\'archivio</p>' + AR.suggest.map(function (p, i) {
          var years = p.y0 ? (p.y0 === p.y1 ? p.y0 : p.y0 + '–' + p.y1) : '';
          return '<button type="button" class="gv-item gv-pl" data-pl="' + i + '"><strong>' + escHtml(p.name) + '</strong><span>' +
            fmtNum(p.n) + (p.n === 1 ? ' partita' : ' partite') + (years ? ' · ' + years : '') + '</span></button>';
        }).join('');
      }
    }
    var classics = GAMES.filter(matches);
    if (classics.length) html += '<p class="gv-group">Classici in evidenza</p>' + classics.map(classicItem).join('');
    if (!html) {
      html = toks.length && AR.loading && !AR.players && AR.info ? '<p class="deck-brass">Carico l\'elenco dei giocatori…</p>' :
        '<p class="deck-brass">Nessun risultato. Prova con un solo cognome, oppure incolla tu le mosse qui sotto.</p>';
    }
    list.innerHTML = html;
    $('gv-count').textContent = AR.info ?
      fmtNum(AR.info.partite) + ' partite nell\'archivio, dal ' + AR.info.anni[0] + ' al ' + AR.info.anni[1] :
      classics.length + (classics.length === 1 ? ' partita' : ' partite') + (state.query ? ' trovate' : ' nell\'archivio');
  }

  function header(pgn, tag) {
    var m = pgn.match(new RegExp('\\[' + tag + '\\s+"([^"]*)"\\]', 'i'));
    return m ? m[1] : '';
  }

  function addPgn() {
    var text = ($('gv-pgn').value || '').trim();
    var msg = $('gv-pgn-msg');
    if (!text) { msg.textContent = 'Incolla prima le mosse della partita (formato PGN).'; return; }
    try {
      var c = new window.Chess();
      c.loadPgn(text);
      var san = c.history();
      if (!san.length) throw new Error('vuota');
      var y = (header(text, 'Date').match(/\d{4}/) || [''])[0];
      var g = {
        id: 'custom-' + Date.now(),
        white: header(text, 'White') || 'Bianco',
        black: header(text, 'Black') || 'Nero',
        event: header(text, 'Event') || 'Partita incollata',
        place: header(text, 'Site') && header(text, 'Site') !== '?' ? header(text, 'Site') : '',
        year: y,
        result: header(text, 'Result') || '*',
        moves: san.map(function (s, i) { return (i % 2 === 0 ? (i / 2 + 1) + '.' : '') + s; }).join(' ')
      };
      GAMES.unshift(g);
      if (AR.player) closePlayer();
      state.query = ''; $('gv-search').value = '';
      msg.textContent = 'Partita aggiunta (resta finché non ricarichi la pagina).';
      $('gv-pgn').value = '';
      selectGame(g.id);
    } catch (e) {
      msg.textContent = 'Non riesco a leggere queste mosse. Controlla che siano in formato PGN e complete.';
    }
  }

  window.initGameViewer = function () {
    if (!$('gv-board') || !window.Chess) return;
    $('gv-search').addEventListener('input', function (e) {
      state.query = e.target.value;
      if (AR.player) closePlayer(); else renderList();
      if (AR.info && state.query.trim()) loadPlayers();
    });
    $('gv-search').addEventListener('focus', function () { if (AR.info) loadPlayers(); });
    $('gv-list').addEventListener('click', function (e) {
      if (e.target.id === 'gv-more') { AR.limit += 100; renderList(); return; }
      var pl = e.target.closest('.gv-pl');
      if (pl) {
        var p = AR.suggest[parseInt(pl.getAttribute('data-pl'), 10)];
        var rest = queryTokens(state.query).filter(function (t) { return p.key.indexOf(t) === -1; });
        openPlayer(p, rest);
        return;
      }
      var b = e.target.closest('.gv-item');
      if (b) {
        selectGame(b.getAttribute('data-id'));
        // sul telefono la scacchiera sta sotto l'elenco: ci porto lo sguardo
        if (window.innerWidth <= 760) setTimeout(function () { $('gv-title').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
      }
    });
    $('gv-back').addEventListener('click', closePlayer);
    ['gv-f-opp', 'gv-f-from', 'gv-f-to'].forEach(function (id) { $(id).addEventListener('input', function () { AR.limit = 100; renderList(); }); });
    ['gv-f-col', 'gv-f-eco'].forEach(function (id) { $(id).addEventListener('change', function () { AR.limit = 100; renderList(); }); });
    $('gv-moves').addEventListener('click', function (e) { var b = e.target.closest('.gv-mv'); if (b) { stop(); goto_(parseInt(b.getAttribute('data-ply'), 10)); } });
    $('gv-first').addEventListener('click', function () { stop(); goto_(0); });
    $('gv-prev').addEventListener('click', function () { stop(); goto_(state.ply - 1); });
    $('gv-next').addEventListener('click', function () { stop(); goto_(state.ply + 1); });
    $('gv-last').addEventListener('click', function () { stop(); goto_(1e6); });
    $('gv-auto').addEventListener('click', toggleAuto);
    $('gv-flip').addEventListener('click', function () { state.flipped = !state.flipped; renderBoard(); });
    $('gv-add').addEventListener('click', addPgn);
    $('partite').addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key === 'ArrowRight') { e.preventDefault(); stop(); goto_(state.ply + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); goto_(state.ply - 1); }
      else if (e.key === 'Home') { e.preventDefault(); stop(); goto_(0); }
      else if (e.key === 'End') { e.preventDefault(); stop(); goto_(1e6); }
    });
    renderList();
    selectGame(GAMES[0].id);
    loadInfo();
    openFromAddress();
  };

  // Le pagine dei giocatori (cartella giocatori/) portano qui con ?giocatore=Nome&avversario=Nome (indirizzo /partite/)
  function openFromAddress() {
    var q;
    try { q = new URLSearchParams(window.location.search); } catch (e) { return; }
    var name = q.get('giocatore');
    if (!name) return;
    var opp = q.get('avversario') || '';
    loadPlayers().then(function () {
      if (!AR.players) return;
      var p = AR.players.filter(function (x) { return x.name === name; })[0];
      if (!p) return;
      openPlayer(p, opp ? queryTokens(opp) : []);
      var sec = document.getElementById('partite');
      if (sec) setTimeout(function () { sec.scrollIntoView({ block: 'start' }); }, 300);
    });
  }
})();

