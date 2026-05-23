import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

function Footer() {
  return (
    <Box
      id="contacts"
      component="footer"
      sx={{
        mt: 6,
        py: 3,
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: '#f8fafc',
      }}
    >
      <Container maxWidth="xl">
        <Typography variant="body2" color="text.secondary">
          © 2026 Самые высокие здания и сооружения
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Контакты: az320332@gmail.com
        </Typography>
      </Container>
    </Box> 
  );
}

export default Footer;
