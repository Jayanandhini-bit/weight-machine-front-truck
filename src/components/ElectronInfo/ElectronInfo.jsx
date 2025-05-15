const ElectronInfo = () => {
  // Check if running in Electron
  const isElectron = window.electron !== undefined

  return (
    <div
      style={{
        padding: "20px",
        margin: "20px",
        border: "1px solid #ccc",
        borderRadius: "5px",
        backgroundColor: "#f8f9fa",
      }}
    >
      <h2>Electron Integration Status</h2>

      {isElectron ? (
        <div>
          <p style={{ color: "green", fontWeight: "bold" }}>✅ Running in Electron</p>
          <p>Node.js version: {window.electron.node()}</p>
          <p>Chrome version: {window.electron.chrome()}</p>
          <p>Electron version: {window.electron.electron()}</p>
          <p>Platform: {window.electron.platform}</p>
        </div>
      ) : (
        <p style={{ color: "red", fontWeight: "bold" }}>❌ Not running in Electron</p>
      )}

      <p>This component helps verify that your application is correctly running within the Electron environment.</p>
    </div>
  )
}

export default ElectronInfo
