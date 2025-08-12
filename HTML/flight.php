<?php
// ----- DATABASE CONNECTION -----
$conn = new mysqli("localhost", "root", "", "flight_db");
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// ----- CREATE TABLES IF NOT EXISTS -----
$conn->query("CREATE TABLE IF NOT EXISTS flights (
    id INT AUTO_INCREMENT PRIMARY KEY,
    flight_name VARCHAR(100),
    from_location VARCHAR(100),
    to_location VARCHAR(100),
    date DATE,
    time TIME,
    price DECIMAL(10,2)
)");

$conn->query("CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    flight_id INT,
    name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    FOREIGN KEY (flight_id) REFERENCES flights(id)
)");

// ----- DUMMY FLIGHT DATA (ONLY ONCE) -----
$check = $conn->query("SELECT COUNT(*) as total FROM flights")->fetch_assoc();
if ($check['total'] == 0) {
    $conn->query("INSERT INTO flights (flight_name, from_location, to_location, date, time, price) VALUES
        ('Indigo 6E123', 'Mumbai', 'Delhi', '2025-04-28', '09:00:00', 3500),
        ('Air India AI456', 'Delhi', 'Bangalore', '2025-04-29', '13:00:00', 4200),
        ('SpiceJet SJ789', 'Chennai', 'Kolkata', '2025-04-30', '07:30:00', 3900)
    ");
}

// ----- HANDLE BOOKING FORM SUBMISSION -----
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['book_now'])) {
    $flight_id = $_POST['flight_id'];
    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];

    $conn->query("INSERT INTO bookings (flight_id, name, email, phone)
                  VALUES ('$flight_id', '$name', '$email', '$phone')");
    echo "<div class='alert alert-success text-center'>Booking Successful! <a href='?'>Back to Home</a></div>";
    exit();
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Flight Booking System</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">
</head>
<body class="container py-4">

<?php
// ----- BOOKING PAGE -----
if (isset($_GET['book'])) {
    $id = $_GET['book'];
    $flight = $conn->query("SELECT * FROM flights WHERE id=$id")->fetch_assoc();
?>
    <h3>Book Flight: <?php echo $flight['flight_name']; ?></h3>
    <form method="POST">
        <input type="hidden" name="flight_id" value="<?php echo $id; ?>">
        <div class="mb-2"><input type="text" name="name" class="form-control" placeholder="Your Name" required></div>
        <div class="mb-2"><input type="email" name="email" class="form-control" placeholder="Your Email" required></div>
        <div class="mb-2"><input type="text" name="phone" class="form-control" placeholder="Phone Number" required></div>
        <button class="btn btn-success" name="book_now">Confirm Booking</button>
        <a href="?" class="btn btn-secondary">Cancel</a>
    </form>

<?php
// ----- ADMIN PANEL: VIEW BOOKINGS -----
} elseif (isset($_GET['admin'])) {
    $result = $conn->query("SELECT b.*, f.flight_name FROM bookings b
                            JOIN flights f ON b.flight_id = f.id");
?>
    <h3>All Bookings</h3>
    <table class="table table-bordered">
        <tr><th>#</th><th>Flight</th><th>Name</th><th>Email</th><th>Phone</th></tr>
        <?php while ($row = $result->fetch_assoc()) { ?>
            <tr>
                <td><?= $row['id'] ?></td>
                <td><?= $row['flight_name'] ?></td>
                <td><?= $row['name'] ?></td>
                <td><?= $row['email'] ?></td>
                <td><?= $row['phone'] ?></td>
            </tr>
        <?php } ?>
    </table>
    <a href="?" class="btn btn-primary">Back to Home</a>

<?php
// ----- DEFAULT: FLIGHT LISTING -----
} else {
    $flights = $conn->query("SELECT * FROM flights");
?>
    <h2>Available Flights</h2>
    <table class="table table-bordered">
        <tr><th>Flight</th><th>From</th><th>To</th><th>Date</th><th>Time</th><th>Price</th><th>Action</th></tr>
        <?php while ($row = $flights->fetch_assoc()) { ?>
            <tr>
                <td><?= $row['flight_name'] ?></td>
                <td><?= $row['from_location'] ?></td>
                <td><?= $row['to_location'] ?></td>
                <td><?= $row['date'] ?></td>
                <td><?= $row['time'] ?></td>
                <td>₹<?= $row['price'] ?></td>
                <td><a href="?book=<?= $row['id'] ?>" class="btn btn-primary">Book</a></td>
            </tr>
        <?php } ?>
    </table>
    <a href="?admin=1" class="btn btn-warning">View All Bookings (Admin)</a>
<?php } ?>

</body>
</html>