# Java — lesson 10: Inheritance, polymorphism, and sealed types

Inheritance lets a subtype supply specialized behavior, while composition assembles behavior through fields. A sealed hierarchy restricts which types may implement a contract. Code using the interface can call an implementation without knowing its concrete class. Prefer a small hierarchy with a meaningful common behavior over inheriting only to reuse a few lines.

## Source files

- [Main.java](Main.java)

## Environment and run instructions

Save in a fresh directory. Run javac --release 21 Main.java, then java Main.

## Expected result

Lesson: Polymorphism

## Exercise

Switch the selected implementation, then explain how composition could select it in a report service.

## Check your approach

Assign new JsonFormat() to format. A ReportService could accept a Format constructor parameter instead of extending a formatting class.

## Watch for this

An override must not reduce visibility. Both interface implementations expose public render methods.
