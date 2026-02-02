import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';
import './InfoBox.css';

export default function InfoBox({info}) {
    const INIT_IMG = info.humidity > 40 ? "https://images.unsplash.com/photo-1516820208784-270b250306e3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c25vdyUyMGZhbGx8ZW58MHx8MHx8fDA%3D" : info.temperature > 15 ? "https://images.unsplash.com/photo-1601134467661-3d775b999c8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D" : "https://images.unsplash.com/photo-1516820208784-270b250306e3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c25vdyUyMGZhbGx8ZW58MHx8MHx8fDA%3D";
    
    return (
        <div className="InfoBox">
            
            <div className='InfoCard'>
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 190 }}
        image={INIT_IMG}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" component="div" sx={{ color: 'text.secondary' }} >
          <p>Temperature = {info.temperature}&deg;C</p>
            <p>Min Temperature = {info.tempmin}&deg;C</p>
            <p>Max Temperature = {info.tempmax}&deg;C</p>
            <p>Humidity = {info.humidity}%</p>
            <p>Weather can be described as {info.description} and feels like {info.feelslike}&deg;C</p>
            
        </Typography>
      </CardContent>
      
    </Card>
    </div>
            
        </div>
    );
}