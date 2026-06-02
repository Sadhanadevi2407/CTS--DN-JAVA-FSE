import java.sql.*;

public class JDBC {
    public static void main(String[] args) {

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            Connection con = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/testdb",
                    "root",
                    "sadhana");

            Statement st = con.createStatement();

            // ✅ INSERT DATA
            st.executeUpdate("INSERT INTO students VALUES (1, 'John')");

            // ✅ READ DATA
            ResultSet rs = st.executeQuery("SELECT * FROM students");

            while (rs.next()) {
                System.out.println(
                        rs.getInt("id") + " " +
                        rs.getString("name")
                );
            }

            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}