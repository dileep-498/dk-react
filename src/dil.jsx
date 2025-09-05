import React, { useState, useEffect, useRef } from 'react';

// Simple icon components
const Play = () => <span style={{fontSize: '16px'}}>▶️</span>;
const Pause = () => <span style={{fontSize: '16px'}}>⏸️</span>;
const SkipForward = () => <span style={{fontSize: '16px'}}>⏭️</span>;
const Filter = () => <span style={{fontSize: '16px'}}>🔍</span>;
const Sun = () => <span style={{fontSize: '16px'}}>☀️</span>;
const Moon = () => <span style={{fontSize: '16px'}}>🌙</span>;
const Activity = () => <span style={{fontSize: '16px'}}>📊</span>;
const Signal = () => <span style={{fontSize: '16px'}}>📶</span>;
const MapPin = () => <span style={{fontSize: '16px'}}>📍</span>;
const Users = () => <span style={{fontSize: '16px'}}>👥</span>;

// CSS styles
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #581c87 100%)',
    color: 'white',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    transition: 'all 0.5s ease'
  },
  header: {
    padding: '24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    background: 'linear-gradient(45deg, #60a5fa, #a855f7, #fb923c)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  subtitle: {
    fontSize: '14px',
    color: '#9ca3af',
    marginTop: '4px'
  },
  buttonGroup: {
    display: 'flex',
    gap: '16px'
  },
  button: {
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    padding: '0 24px',
    marginBottom: '24px'
  },
  statCard: {
    padding: '24px',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    position: 'relative',
    overflow: 'hidden',
    transition: 'all 0.3s ease'
  },
  statIcon: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '8px'
  },
  statTitle: {
    fontSize: '14px',
    color: '#d1d5db',
    fontWeight: '500'
  },
  statValue: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '4px'
  },
  statSubtitle: {
    fontSize: '12px',
    color: '#9ca3af'
  },
  mainContent: {
    padding: '0 24px',
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '24px',
    height: 'calc(100vh - 400px)'
  },
  mapContainer: {
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    position: 'relative',
    overflow: 'hidden'
  },
  canvas: {
    width: '100%',
    height: '100%',
    borderRadius: '16px'
  },
  legend: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    padding: '16px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)'
  },
  legendTitle: {
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '8px',
    color: 'white'
  },
  legendGradient: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px'
  },
  gradientBar: {
    width: '60px',
    height: '8px',
    borderRadius: '4px',
    background: 'linear-gradient(to right, #3b82f6, #8b5cf6, #ef4444)'
  },
  tooltip: {
    position: 'absolute',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    background: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    pointerEvents: 'none',
    transition: 'all 0.2s ease',
    fontSize: '14px',
    zIndex: 10
  },
  controls: {
    padding: '24px'
  },
  controlsContainer: {
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    padding: '24px'
  },
  controlsTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },
  controlsButtons: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  playButton: {
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid rgba(59, 130, 246, 0.3)',
    background: 'rgba(59, 130, 246, 0.2)',
    backdropFilter: 'blur(10px)',
    color: '#60a5fa',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  slider: {
    width: '100%',
    height: '8px',
    borderRadius: '4px',
    background: 'linear-gradient(to right, #3b82f6, #8b5cf6, #f59e0b)',
    appearance: 'none',
    cursor: 'pointer'
  },
  sliderLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '8px',
    fontSize: '12px',
    color: '#9ca3af'
  }
};

// Mock data generator
const generateMockData = (timestamp) => {
  const data = [];
  const hotspots = [
    { lat: 37.7749, lng: -122.4194, intensity: 0.8 },
    { lat: 37.7849, lng: -122.4094, intensity: 0.6 },
    { lat: 37.7649, lng: -122.4294, intensity: 0.7 },
    { lat: 37.7549, lng: -122.4394, intensity: 0.5 },
    { lat: 37.7949, lng: -122.3994, intensity: 0.9 },
  ];
  
  hotspots.forEach(hotspot => {
    const count = Math.floor(Math.random() * 50) + 10;
    for (let i = 0; i < count; i++) {
      const jitterLat = (Math.random() - 0.5) * 0.01;
      const jitterLng = (Math.random() - 0.5) * 0.01;
      
      data.push({
        position: [hotspot.lng + jitterLng, hotspot.lat + jitterLat],
        weight: Math.random() * hotspot.intensity * (Math.sin(timestamp * 0.001) * 0.3 + 0.7),
        carrier: ['Verizon', 'AT&T', 'T-Mobile', 'Sprint'][Math.floor(Math.random() * 4)],
        timestamp: timestamp
      });
    }
  });
  
  return data;
};

const MobileHeatmapApp = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [hoveredData, setHoveredData] = useState(null);
  const [mapData, setMapData] = useState([]);
  const [stats, setStats] = useState({
    totalHotspots: 0,
    avgSignal: 0,
    topArea: 'Downtown SF',
    activeDevices: 0
  });

  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Update data
  useEffect(() => {
    const updateData = () => {
      const newData = generateMockData(Date.now() + currentTime * 60000);
      setMapData(newData);
      
      setStats({
        totalHotspots: newData.length,
        avgSignal: Math.floor(newData.reduce((acc, p) => acc + p.weight, 0) / newData.length * 100),
        topArea: 'SOMA District',
        activeDevices: Math.floor(newData.length * 1.5)
      });
    };
    
    updateData();
    const interval = setInterval(updateData, 2000);
    return () => clearInterval(interval);
  }, [currentTime]);

  // Animation loop
  useEffect(() => {
    if (isPlaying) {
      const animate = () => {
        setCurrentTime(prev => prev + playbackSpeed);
        animationRef.current = requestAnimationFrame(animate);
      };
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, playbackSpeed]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);
    
    const { width, height } = canvas;
    
    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, width, height);
    
    // Draw heatmap points
    mapData.forEach(point => {
      const x = (point.position[0] + 122.5) / 0.15 * (width / 2);
      const y = (height / 2) - (point.position[1] - 37.7) / 0.1 * (height / 2);
      const intensity = point.weight;
      
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 30 * intensity);
      
      if (intensity > 0.7) {
        gradient.addColorStop(0, `rgba(255, 69, 0, ${intensity * 0.8})`);
        gradient.addColorStop(0.5, `rgba(255, 140, 0, ${intensity * 0.4})`);
        gradient.addColorStop(1, 'rgba(255, 140, 0, 0)');
      } else if (intensity > 0.4) {
        gradient.addColorStop(0, `rgba(138, 43, 226, ${intensity * 0.8})`);
        gradient.addColorStop(0.5, `rgba(75, 0, 130, ${intensity * 0.4})`);
        gradient.addColorStop(1, 'rgba(75, 0, 130, 0)');
      } else {
        gradient.addColorStop(0, `rgba(0, 191, 255, ${intensity * 0.8})`);
        gradient.addColorStop(0.5, `rgba(65, 105, 225, ${intensity * 0.4})`);
        gradient.addColorStop(1, 'rgba(65, 105, 225, 0)');
      }
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, 30 * intensity, 0, 2 * Math.PI);
      ctx.fill();
    });
  }, [mapData]);

  const StatCard = ({ icon: Icon, title, value, subtitle }) => (
    <div 
      style={{
        ...styles.statCard,
        ':hover': { transform: 'scale(1.05)' }
      }}
      onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
    >
      <div style={styles.statIcon}>
        <Icon />
        <span style={styles.statTitle}>{title}</span>
      </div>
      <div style={styles.statValue}>{value}</div>
      {subtitle && <div style={styles.statSubtitle}>{subtitle}</div>}
    </div>
  );

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>Mobile Usage Analytics</h1>
          <p style={styles.subtitle}>Real-time network activity visualization</p>
        </div>
        
        <div style={styles.buttonGroup}>
          <button
            style={styles.button}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
          >
            <Filter />
          </button>
          
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            style={styles.button}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
          >
            {isDarkMode ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <StatCard
          icon={Activity}
          title="Active Hotspots"
          value={stats.totalHotspots}
          subtitle="Live connections"
        />
        <StatCard
          icon={Signal}
          title="Avg Signal"
          value={`${stats.avgSignal}%`}
          subtitle="Network quality"
        />
        <StatCard
          icon={MapPin}
          title="Top Area"
          value={stats.topArea}
          subtitle="Highest activity"
        />
        <StatCard
          icon={Users}
          title="Devices"
          value={stats.activeDevices}
          subtitle="Currently active"
        />
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.mapContainer}>
          <canvas 
            ref={canvasRef}
            style={styles.canvas}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              setHoveredData({
                x: x,
                y: y,
                area: 'Mission District',
                devices: Math.floor(Math.random() * 100) + 50,
                avgSignal: Math.floor(Math.random() * 40) + 60
              });
            }}
            onMouseLeave={() => setHoveredData(null)}
          />
          
          {/* Legend */}
          <div style={styles.legend}>
            <h4 style={styles.legendTitle}>Intensity</h4>
            <div style={styles.legendGradient}>
              <div style={styles.gradientBar}></div>
              <span style={{ color: '#d1d5db' }}>Low → High</span>
            </div>
          </div>

          {/* Tooltip */}
          {hoveredData && (
            <div 
              style={{
                ...styles.tooltip,
                left: hoveredData.x + 10,
                top: hoveredData.y - 10
              }}
            >
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                {hoveredData.area}
              </div>
              <div style={{ fontSize: '12px', color: '#d1d5db' }}>
                {hoveredData.devices} devices
              </div>
              <div style={{ fontSize: '12px', color: '#d1d5db' }}>
                {hoveredData.avgSignal}% signal
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div style={styles.controls}>
        <div style={styles.controlsContainer}>
          <div style={styles.controlsTop}>
            <div style={styles.controlsButtons}>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                style={styles.playButton}
                onMouseEnter={(e) => e.target.style.background = 'rgba(59, 130, 246, 0.3)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(59, 130, 246, 0.2)'}
              >
                {isPlaying ? <Pause /> : <Play />}
              </button>
              
              <button
                onClick={() => setPlaybackSpeed(prev => prev === 4 ? 1 : prev * 2)}
                style={styles.button}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                <SkipForward />
              </button>
              
              <span style={{ fontSize: '14px', color: '#d1d5db' }}>
                {playbackSpeed}x speed
              </span>
            </div>
            
            <div style={{ fontSize: '14px', color: '#d1d5db' }}>
              Time: {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}
            </div>
          </div>
          
          <div>
            <input
              type="range"
              min="0"
              max="1440"
              value={currentTime % 1440}
              onChange={(e) => setCurrentTime(parseInt(e.target.value))}
              style={styles.slider}
            />
            <div style={styles.sliderLabels}>
              <span>00:00</span>
              <span>12:00</span>
              <span>24:00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileHeatmapApp;