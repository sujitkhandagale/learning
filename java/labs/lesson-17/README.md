# Java — lesson 17: JDBC prepared statements and transactions

JDBC separates the connection, statement, and result set. PreparedStatement binds data as values rather than concatenating SQL. A transaction must use one connection from beginning to commit or rollback. This reusable class compiles with the JDK; running it requires a JDBC driver and a configured practice database containing the earlier MySQL tables.

## Source files

- [LessonRepository.java](LessonRepository.java)

## Environment and run instructions

Compile with javac --release 21 LessonRepository.java. For a runtime exercise, call complete with a dedicated connection to learning_tutorial_mysql and a MySQL JDBC driver on the classpath.

## Expected result

Compilation succeeds. A call for an existing lesson reports one matched update, subject to the driver affected-row setting.

## Exercise

Add a read method returning Optional<String> for a title.

## Check your approach

Prepare SELECT title FROM lessons WHERE id = ?, bind id, and use a nested try-with-resources ResultSet. Return an empty Optional when next() is false.

## Watch for this

This method must own the transaction; do not call it inside a larger caller-managed transaction. A production repository normally delegates transaction ownership to the service layer.
