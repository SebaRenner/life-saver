namespace LifeSaver.Application;

public interface ITransactionRunner
{
    public Task<T> ExecuteAsync<T>(Func<Task<T>> action, CancellationToken cancellationToken = default);
}
