import { useContext } from "react";
import { AuthContext } from '../contexts/authContext';
import { Link } from "react-router";
import { Container, Typography, Button, Stack } from "@mui/material";

const StartPage = () => {
    const context = useContext(AuthContext);

    return (
        <Container sx={{ textAlign: 'center' }}>
            {context.isAuthenticated ? (
                <>
    <Typography variant="h6" sx={{ mb: 3 }}>
        Welcome {context.userName}!
    </Typography>
    <Stack direction="row" spacing={2} sx={{ justifyContent: "center" }}>
        <Button variant="contained" component={Link} to="/tasks" sx={{ bgcolor: '#414073' }}>
            My Checklist
        </Button>
        <Button variant="outlined" component={Link} to="/profile" sx={{ color: '#414073', borderColor: '#414073' }}>
            Profile
        </Button>
    </Stack>
</>
            ) : (
                <>
                <Typography variant="h6" sx={{ mb: 3 }}>
                    Keep track of notes, plans and deadlines 
                </Typography>
                <Stack variant="h6" direction="row" spacing={2} sx={{ justifyContent: "center", padding: "10px", borderRadius: "4px" }}>
                    <Button variant="contained" component={Link} to="/login" sx={{ mr: 2, backgroundColor: '#414073', color: 'white' }}>
                        Login
                    </Button>
                    <Button variant="contained" component={Link} to="/signup" sx={{ backgroundColor: '#414073', color: 'white' }}>
                        Signup
                    </Button>
                </Stack>
                </>
            )}
        </Container>
    );
};

export default StartPage;