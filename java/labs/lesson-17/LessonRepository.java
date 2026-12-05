import java.sql.*;
public class LessonRepository {
    public static int complete(Connection connection, int id) throws SQLException {
        boolean previous = connection.getAutoCommit();
        connection.setAutoCommit(false);
        try (var statement = connection.prepareStatement("UPDATE lessons SET done = TRUE WHERE id = ?")) {
            statement.setInt(1, id);
            int affected = statement.executeUpdate();
            connection.commit();
            return affected;
        } catch (SQLException error) {
            connection.rollback();
            throw error;
        } finally {
            connection.setAutoCommit(previous);
        }
    }
}
