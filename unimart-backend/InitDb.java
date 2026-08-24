import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class InitDb {
    public static void main(String[] args) {
        try {
            Connection conn = DriverManager.getConnection("jdbc:mysql://127.0.0.1:3306/?allowPublicKeyRetrieval=true&useSSL=false", "root", "");
            Statement stmt = conn.createStatement();
            System.out.println("Executing schema and user initialization...");
            
            stmt.execute("CREATE DATABASE IF NOT EXISTS unimart CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci");
            stmt.execute("CREATE USER IF NOT EXISTS 'unimart_app'@'localhost' IDENTIFIED BY 'UniMartLocalApp#2026'");
            stmt.execute("GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, REFERENCES ON unimart.* TO 'unimart_app'@'localhost'");
            stmt.execute("FLUSH PRIVILEGES");
            
            System.out.println("Initialization complete!");
            stmt.close();
            conn.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
